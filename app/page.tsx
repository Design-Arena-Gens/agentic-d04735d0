import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>وعليكم السلام ورحمة الله وبركاته</h1>
      <p>
        أهلاً وسهلاً بك في هذه الصفحة البسيطة التي ترحب بك بتحية الإسلام وتشاركك
        لحظة من السكينة، مع رسالة إيجابية لبداية يومك.
      </p>
      <Link className="cta" href="#explore">
        استكشف المزيد
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m8 5 8 7-8 7"
          />
        </svg>
      </Link>
      <section id="explore" style={{ marginTop: "3rem", textAlign: "right" }}>
        <h2 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>
          رسالة اليوم
        </h2>
        <p style={{ fontSize: "1.1rem", color: "#0f172a" }}>
          اجعل قلبك عامرًا بالسلام، واستحضر الامتنان في كلماتك وأفعالك، فبها
          تنال بركة اليوم وسعادة اللحظة.
        </p>
      </section>
    </main>
  );
}
