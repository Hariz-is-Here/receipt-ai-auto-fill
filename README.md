# ReceiptAI - Receipt-to-Form Auto-Fill Web App

This is a simple web application built for the TP Malaysia AI Intern Assessment. It extracts key information from receipt images using Google's Gemini AI and auto-fills a form for user review.

## Features

- **Receipt Upload**: Upload images of receipts (PNG, JPG, WEBP).
- **AI Extraction**: Uses `gemini-1.5-flash` to extract:
  - Merchant Name
  - Date
  - Total Amount
  - Currency
- **Review & Edit**: Extracted data is presented in an editable form for verification.
- **Submission History**: Local session history of submitted receipts.
- **Modern UI**: Built with Next.js, Tailwind CSS, and Lucide icons.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **AI Model**: [Google Gemini 1.5 Flash](https://ai.google.dev/models/gemini)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)

## Getting Started

### Prerequisites

- Node.js 18+ installed.
- A Gemini API Key from [Google AI Studio](https://aistudio.google.com/).

### Installation

1. Clone this repository or download the source code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the root directory and add your Gemini API Key:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## AI Implementation

### Model
We use **Gemini 1.5 Flash** for its speed, cost-efficiency, and native multimodal support, making it ideal for OCR and data extraction tasks.

### Prompt
The system uses a structured prompt to ensure consistent JSON output:

```text
Extract the following details from this receipt image:
- Merchant name
- Date (format as YYYY-MM-DD if possible)
- Total amount (as a number)
- Currency (as a 3-letter code like USD, MYR, etc.)

Return the data in the following JSON format:
{
  "merchantName": "string",
  "date": "string",
  "totalAmount": number,
  "currency": "string"
}

Only return the JSON object, nothing else.
```

## Deployment
This app is ready to be deployed on [Vercel](https://vercel.com). Simply push to GitHub and connect your repository. Don't forget to add your `NEXT_PUBLIC_GEMINI_API_KEY` in the Vercel project environment variables.
