import type { Metadata } from "next";
import {
  ArchBlock,
  CaseStudyLayout,
  ChallengeCard,
  StudyList,
  StudySection,
} from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "CinePlex — Movie Ticket Booking System",
  description:
    "Full-stack movie-ticket booking platform — Java 21, Spring Boot, PostgreSQL and React — with concurrency-safe seat booking via database-level pessimistic locking and an agentic AI booking assistant built on Spring AI.",
};

export default function CineplexCaseStudyPage() {
  return (
    <CaseStudyLayout
      slug="cineplex"
      category="Personal Project"
      title="CinePlex — Movie Ticket Booking System"
      subtitle="Concurrency-safe movie discovery, seat booking and an agentic AI assistant built end to end with Java 21, Spring Boot, PostgreSQL and React."
      role="Full Stack & AI"
      timeline="2025"
      stack={["Java 21", "Spring Boot", "Spring AI", "PostgreSQL", "React", "Docker", "Gemini"]}
      image={{ src: "/cineplex.png", alt: "CinePlex movie discovery and booking interface" }}
    >
      <StudySection label="Overview">
        <p>
          A full-stack movie-ticket booking platform built with Java 21, Spring Boot, PostgreSQL and
          React. It covers movie and showtime discovery, seat selection, and a booking and payment
          flow designed to stay correct under concurrent demand for the same seats. A conversational
          AI assistant, built with Spring AI and Gemini tool-calling, can search shows and place
          bookings on the user&apos;s behalf.
        </p>
      </StudySection>

      <StudySection label="Problem & Context">
        <p>
          Seat booking is a classic concurrency problem: two users can select the same seat at the
          same moment, and naive checks let both bookings through. The system needs a reservation
          model that holds seats safely during checkout, releases them on timeout or cancellation,
          and never double-sells.
        </p>
      </StudySection>

      <StudySection label="My Contribution">
        <p className="mb-4 text-[var(--ink-muted)]">
          Built the complete system — backend, database design, frontend and the AI assistant.
        </p>
        <StudyList
          items={[
            "Spring Boot REST services for movies, showtimes, seat inventory, bookings and payments",
            "Concurrency-safe seat booking using database-level pessimistic locking",
            "Transactional hold / confirm / cancel flow with automatic release of expired holds",
            "Dynamic pricing — weekday, weekend and premium rates — via a Strategy-pattern pricing layer",
            "React frontend for discovery, seat-map selection and checkout",
            "Agentic AI booking assistant with Spring AI + Gemini tool-calling, containerised with Docker",
          ]}
        />
      </StudySection>

      <StudySection label="Technical Architecture">
        <ArchBlock
          lines={[
            "React client → Spring Boot REST API",
            "Booking request → @Transactional service",
            "→ SELECT ... FOR UPDATE on target seat rows (pessimistic lock)",
            "→ create HOLD with expiry → return hold reference",
            "Confirm → payment → HOLD → CONFIRMED (same transaction)",
            "Scheduler → releases expired HOLDs back to available",
            "Pricing → Strategy pattern (weekday / weekend / premium)",
            "AI assistant → Spring AI + Gemini tool-calling → same booking API",
            "PostgreSQL · Docker",
          ]}
        />
      </StudySection>

      <StudySection label="Key Engineering Challenges">
        <div className="space-y-4">
          <ChallengeCard
            title="Preventing double-booked seats"
            problem="Concurrent requests for the same seat must not both succeed, and the check has to survive race windows between checking availability and committing."
            solution="Pessimistic row locks (SELECT ... FOR UPDATE) on target seat rows inside a single transaction, so competing transactions block until commit or rollback and then re-read true state."
          />
          <ChallengeCard
            title="Holds that never leak inventory"
            problem="A seat held during checkout must be returned automatically if the user abandons checkout or payment fails."
            solution="An explicit hold / confirm / cancel state model with expiry timestamps and a scheduled job that releases lapsed holds back into the available pool."
          />
          <ChallengeCard
            title="Letting an AI agent book safely"
            problem="The assistant needed to take real booking actions (search, hold, confirm) rather than merely answering static questions."
            solution="Exposed booking operations as Spring AI tools invoking the exact same transactional service used by the UI, preserving concurrency and pricing guarantees regardless of caller."
          />
        </div>
      </StudySection>

      <StudySection label="Impact">
        <StudyList
          items={[
            "Demonstrates backend depth — Java / Spring Boot, PostgreSQL, transactions and concurrency control",
            "Concurrency-safe booking with zero double-sold seats under parallel load testing",
            "End-to-end AI integration: an agent that transacts through the real booking API",
          ]}
        />
      </StudySection>
    </CaseStudyLayout>
  );
}
