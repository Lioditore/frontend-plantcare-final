import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const PREDICT_URL =
  "https://plantcare-backend-b8ad.onrender.com/predict";

export default function Detection() {
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setResult(null);
    setError("");
  };

  const handleAnalyzeImage = async () => {
    if (!imageFile) {
      setError("Please choose an image first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const formData = new FormData();
      formData.append("file", imageFile);

      const response = await fetch(PREDICT_URL, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Prediction request failed");
      }

      const data = await response.json();

      console.log("Prediction Result:", data);

      setResult(data);
    } catch (err) {
      console.error(err);

      setError(
        err.message || "Something went wrong while predicting."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E2F5CA] px-4 py-6">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl bg-white px-6 py-5 shadow-md">
        <h1 className="text-2xl font-bold md:text-3xl">
          <span className="text-[#1C5925]">Plant</span>
          <span className="text-[#00BC1D]">Care</span>
        </h1>

        <div className="flex gap-4 text-sm font-bold md:gap-10 md:text-xl">
          <Link to="/">HOME</Link>

          <Link
            to="/detection"
            className="rounded-full bg-[#58844380] px-5 py-2"
          >
            DETECTION
          </Link>

          <Link to="/about">ABOUT</Link>
        </div>
      </nav>

      {/* Content */}
      <section className="mx-auto mt-16 max-w-4xl">
        <h1 className="mb-4 text-center text-3xl font-bold md:text-5xl">
          Upload Your Image
        </h1>

        <p className="mb-8 text-center text-sm md:text-lg">
          Upload image and AI will identify the disease.
        </p>

        {/* Upload Box */}
        <div className="rounded-3xl bg-[#BADFAF] p-8 shadow-lg">
          <label
            htmlFor="image-upload"
            className="flex min-h-[500px] cursor-pointer flex-col items-center justify-center rounded-3xl border-4 border-dashed border-black transition hover:bg-green-100"
          >
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="max-h-[400px] rounded-xl object-contain"
              />
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mb-6 h-24 w-24"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"
                  />
                </svg>

                <h3 className="mb-2 text-lg font-medium">
                  Upload image here
                </h3>

                <p className="text-center text-sm text-gray-700">
                  Click to select an image
                </p>
              </>
            )}
          </label>

          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          <div className="mt-6 flex justify-center">
            <button
              onClick={handleAnalyzeImage}
              disabled={!imageFile || loading}
              className="rounded-xl bg-[#2C472A] px-8 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Analyzing..." : "Analyze Image"}
            </button>
          </div>

          {error && (
            <div className="mt-4 rounded-2xl bg-red-100 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}
        </div>

        {/* Result */}
        {result && (
          <div className="mt-8 space-y-6 rounded-3xl bg-white p-8 shadow-lg">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl bg-[#E8F4DD] p-6 text-center">
                <div className="text-sm uppercase text-gray-500">
                  Prediction
                </div>

                <div className="mt-3 text-2xl font-bold text-[#1C5925]">
                  {result.prediction || "-"}
                </div>
              </div>

              <div className="rounded-3xl bg-[#E8F4DD] p-6 text-center">
                <div className="text-sm uppercase text-gray-500">
                  Confidence
                </div>

                <div className="mt-3 text-2xl font-bold text-[#1C5925]">
                  {typeof result.confidence === "number"
                    ? `${(result.confidence * 100).toFixed(2)}%`
                    : result.confidence || "-"}
                </div>
              </div>

              {result.gradcam_url && (
                <div className="rounded-3xl bg-[#E8F4DD] p-6 text-center">
                  <div className="text-sm uppercase text-gray-500">
                    GradCAM
                  </div>

                  <a
                    href={result.gradcam_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-[#1C5925] underline"
                  >
                    Open image
                  </a>
                </div>
              )}
            </div>

            {result.gradcam_url && (
              <div className="rounded-3xl bg-[#F6FFF0] p-6 text-center">
                <img
                  src={result.gradcam_url}
                  alt="GradCAM"
                  className="mx-auto max-h-[420px] w-full max-w-2xl rounded-3xl object-contain"
                />
              </div>
            )}

            <pre className="overflow-auto rounded-xl bg-gray-100 p-4 text-left text-sm">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </section>
    </div>
  );
}