// Firebase project ID (Firebase console > Project settings). It is public, not a
// secret: firestore.rules decides what visitors may do. While it is empty, the
// testimonials page shows a WhatsApp button instead of the review form.
export const firebaseProjectId = "";

const reviewsUrl = `https://firestore.googleapis.com/v1/projects/${firebaseProjectId}/databases/(default)/documents/reviews`;

const fromDocument = ({ name, createTime, fields }) => ({
  id: name,
  createTime,
  name: fields.name.stringValue,
  role: fields.role.stringValue,
  message: fields.message.stringValue,
  rating: Number(fields.rating.integerValue),
  photo: fields.photo.stringValue,
  project: fields.project.stringValue,
});

const request = async (url, options) => {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`Reviews request failed: ${response.status}`);
  return response.json();
};

export const getReviews = async () => {
  // Loads up to 300 reviews, which is the most Firestore returns in one page
  const { documents = [] } = await request(`${reviewsUrl}?pageSize=300`);
  return documents.map(fromDocument).sort((a, b) => b.createTime.localeCompare(a.createTime));
};

export const addReview = async ({ name, role, message, rating, photo, project }) =>
  fromDocument(
    await request(reviewsUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: {
          name: { stringValue: name },
          role: { stringValue: role },
          message: { stringValue: message },
          rating: { integerValue: String(rating) },
          photo: { stringValue: photo },
          project: { stringValue: project },
        },
      }),
    })
  );
