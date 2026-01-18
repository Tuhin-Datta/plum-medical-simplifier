# AI-Powered Medical Report Simplifier

## Project Overview
This project is an AI-powered full-stack application designed to simplify complex medical reports for patients. It accepts medical reports (images or text), extracts key diagnostic metrics using OCR and AI, and provides a patient-friendly summary alongside the technical data.

**Problem Statement Solved:** Problem 3 (AI-Powered Medical Report Simplifier)

## Architecture
- **Frontend:** React + Vite (Fast, responsive UI)
- **Backend:** Node.js + Express (API handling)
- **AI/OCR Engine:** Google Gemini 1.5 Flash (Multimodal analysis for one-shot OCR & extraction)
- **Guardrails:** Implemented JSON validation and hallucination checks to ensure data integrity.

## Features
- **Multimodal Input:** Accepts image uploads (OCR) or text.
- **Auto-Normalization:** Converts raw values into standard JSON structure with units and status.
- **Dual View:** Displays a "Patient Summary" card vs. "Technical Data" table.
- **Mock/Live Mode:** Includes a mock mode for reliable demonstration purposes.

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Google Gemini API Key

### Installation
1. Clone the repository:
   ```bash
   git clone <YOUR_GITHUB_REPO_LINK_HERE>
   cd plum-assignment