const API_BASE_URL =
  import.meta.env.VITE_AI_API_URL ||
  "http://localhost:8000";

const USE_MOCK_AI =
  import.meta.env.VITE_USE_MOCK_AI !== "false";

export async function classifyEWaste(
  imageFile
) {
  if (USE_MOCK_AI) {
    return mockClassification(imageFile);
  }

  const formData = new FormData();

  formData.append(
    "image",
    imageFile
  );

  const response = await fetch(
    `${API_BASE_URL}/recognize`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error(
      "AI classification failed."
    );
  }

  return response.json();
}

function mockClassification(imageFile) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name: "Laptop",
        confidence: 94.7,
        material: "Aluminium / PCB / Plastic",
        riskLevel: "Medium",
        estimatedValue: 1850,
        imageName: imageFile.name,
      });
    }, 1500);
  });
}