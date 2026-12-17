
import Image from "next/image";

export default function WorkInProgress() {
  return (
    <section className="work-area">
      <div className="work-content">
        <Image
          src="/images/Spazio%20ai%20giovani.jpeg"
          alt="Spazio ai giovani"
          width={280}
          height={200}
          priority
          style={{
            width: "auto",
            height: "auto",
            maxWidth: "280px",
            maxHeight: "200px",
            objectFit: "contain",
          }}
        />

        <h2>WORK IN PROGRESS</h2>
        <p>
          Questa sezione è attualmente in fase di sviluppo.
        </p>
      </div>
    </section>
  );
}
