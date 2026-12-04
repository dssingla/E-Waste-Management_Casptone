import {
  ScanSearch,
  Sparkles,
} from "lucide-react";

import { useEffect, useState } from "react";

import ImageUploader from "../components/ImageUploader";

import AnalysisResult from "../components/AnalysisResult";

import AnalysisHistory from "../components/AnalysisHistory";

import { classifyEWaste } from "../api/ewasteApi";

import {
  presentAnalysisResult,
} from "../presenters/EWastePresenter";

import {
  createEWasteRecord,
} from "../models/ewaste.model";

export default function EWasteView() {
  const [file, setFile] =
    useState(null);

  const [preview, setPreview] =
    useState(null);

  const [result, setResult] =
    useState(null);

  const [history, setHistory] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function handleFileChange(
    selectedFile
  ) {
    setError("");
    setResult(null);

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFile(selectedFile);

    setPreview(
      URL.createObjectURL(
        selectedFile
      )
    );
  }

  function handleRemove() {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");
  }

  async function handleAnalyse() {
    if (!file) {
      setError(
        "Please upload an e-waste image first."
      );

      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response =
        await classifyEWaste(file);

      const formattedResult =
        presentAnalysisResult(
          response
        );

      setResult(
        formattedResult
      );

      const record =
        createEWasteRecord({
          id:
            `EW-${Date.now()}`,

          ...formattedResult,

          imageUrl: preview,
        });

      setHistory((current) => [
        record,
        ...current,
      ]);

    } catch (err) {
      console.error(err);

      setError(
        err.message ||
          "Unable to analyse the image."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      className="
        mx-auto
        max-w-[1400px]
        space-y-5
        pt-4
      "
    >

      {/* Header */}

      <div
        className="
          flex
          flex-col
          justify-between
          gap-4
          sm:flex-row
          sm:items-end
        "
      >

        <div>

          <div
            className="
              flex
              items-center
              gap-2
            "
          >

            <Sparkles
              size={15}
              className="
                text-zinc-500
                dark:text-[#a8bcae]
              "
            />

            <p
              className="
                text-[9px]
                font-bold
                tracking-[0.18em]
                text-zinc-500
                dark:text-[#718178]
              "
            >
              AI-POWERED ANALYSIS
            </p>

          </div>

          <h1
            className="
              mt-2
              text-3xl
              font-semibold
              tracking-tight
            "
          >
            E-Waste Classification
          </h1>

          <p
            className="
              mt-2
              max-w-2xl
              text-sm
              leading-6
              text-zinc-500
              dark:text-[#718078]
            "
          >
            Identify electronic waste,
            estimate recoverable materials
            and assess processing risk using
            the AI classification pipeline.
          </p>

        </div>

      </div>

      {/* Main analysis */}

      <div
        className="
          grid
          gap-5
          xl:grid-cols-2
        "
      >

        {/* Upload */}

        <div
          className="
            rounded-2xl
            border
            border-zinc-200
            bg-white
            p-5
            dark:border-[#203027]
            dark:bg-[#0c1611]
          "
        >

          <div className="mb-4">

            <p className="text-sm font-semibold">
              Upload Device Image
            </p>

            <p
              className="
                mt-1
                text-[10px]
                text-zinc-500
                dark:text-[#65736b]
              "
            >
              Use a clear image with the
              device or component visible.
            </p>

          </div>

          <ImageUploader
            file={file}
            preview={preview}
            onFileChange={
              handleFileChange
            }
            onRemove={
              handleRemove
            }
          />

          {error && (
            <div
              className="
                mt-4
                rounded-xl
                border
                border-red-200
                bg-red-50
                px-4
                py-3
                text-xs
                text-red-600
                dark:border-red-900/40
                dark:bg-red-950/20
                dark:text-red-300
              "
            >
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={!file || loading}
            onClick={
              handleAnalyse
            }
            className="
              mt-4
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-zinc-900
              px-4
              py-3
              text-xs
              font-semibold
              text-white
              transition
              hover:bg-zinc-700
              disabled:cursor-not-allowed
              disabled:opacity-40
              dark:bg-[#d8e3db]
              dark:text-[#09110d]
              dark:hover:bg-white
            "
          >

            <ScanSearch size={16} />

            {loading
              ? "AI is analysing..."
              : "Analyse E-Waste"}

          </button>

        </div>

        {/* Result */}

        <AnalysisResult
          result={result}
        />

      </div>

      {/* History */}

      <AnalysisHistory
        history={history}
      />

    </section>
  );
}