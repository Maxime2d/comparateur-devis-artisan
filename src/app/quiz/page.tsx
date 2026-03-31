import { Metadata } from "next";
import QuizClient from "@/components/quiz/quiz-client";

export const metadata: Metadata = {
  title: "Quiz — Quel logiciel de devis pour votre métier ?",
  description: "Répondez à 8 questions pour trouver le logiciel de devis et facturation le mieux adapté à votre activité d'artisan ou entreprise BTP.",
};

export default function QuizPage() {
  return <QuizClient />;
}