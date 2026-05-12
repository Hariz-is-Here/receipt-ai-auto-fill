"use client";

import { useState } from "react";
import ReceiptUploader from "@/components/ReceiptUploader";
import ExtractionForm from "@/components/ExtractionForm";
import { ReceiptData } from "@/lib/gemini";
import { toast } from "react-hot-toast";
import { Sparkles, History } from "lucide-react";

export default function Home() {
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedData, setExtractedData] = useState<ReceiptData | null>(null);
  const [history, setHistory] = useState<ReceiptData[]>([]);

  const handleUpload = async (image: string, mimeType: string) => {
    setIsExtracting(true);
    try {
      const response = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image, mimeType }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to extract data");
      }

      setExtractedData(data);
      toast.success("Data extracted successfully!");
    } catch (error) {
      console.error(error);
      const message = error instanceof Error ? error.message : "Something went wrong during extraction";
      toast.error(message);
    } finally {
      setIsExtracting(false);
    }
  };

  const handleSubmit = (data: ReceiptData) => {
    // Save to local state "history"
    setHistory((prev) => [data, ...prev]);
    setExtractedData(null);
  };

  const reset = () => {
    setExtractedData(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-slate-900 sm:text-5xl tracking-tight">
          Extract Receipt Data in Seconds
        </h2>
        <p className="mt-4 text-xl text-slate-600 font-medium">
          Upload a receipt and let AI do the data entry for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Sparkles className="text-blue-600" size={24} />
              1. Upload Receipt
            </h3>
            <ReceiptUploader onUpload={handleUpload} isExtracting={isExtracting} />
          </section>

          {extractedData && (
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Sparkles className="text-blue-600" size={24} />
                2. Review & Edit
              </h3>
              <ExtractionForm
                key={extractedData.merchantName + extractedData.date + extractedData.totalAmount}
                data={extractedData}
                onSubmit={handleSubmit}
                onReset={reset}
              />
            </section>
          )}
        </div>

        <div className="lg:col-span-2">
          <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 sticky top-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <History className="text-blue-600" size={24} />
              Submission History
            </h3>
            {history.length === 0 ? (
              <div className="text-center py-12 text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
                <p className="text-base font-medium">No submissions yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((item, index) => (
                  <div
                    key={index}
                    className="p-5 rounded-xl bg-slate-50 border border-slate-100 transition-all hover:border-blue-200 hover:shadow-md"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-slate-900 text-base">{item.merchantName}</span>
                      <span className="text-blue-700 font-bold text-base">
                        {item.currency} {item.totalAmount.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-slate-500 font-medium text-sm">{item.date}</div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
