import "./App.css";
import { useState } from "react";

export default function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const coach = "Carlo Ancelotti";
  const director = "Rodrigo Caetano";

  const players = [
    {
      name: "Alisson Becker",
      position: "Goalkeeper",
      type: "starter",
      club: "Liverpool",
      image: "https://media.gettyimages.com/id/2280073364/photo/brazil-portraits-fifa-world-cup-2026.jpg?s=612x612&w=0&k=20&c=mGiGyve3X3yJ-pZWen-fRshuePUomjQPE1-eIVP6ynM=",
    },
    {
      name: "Ederson",
      position: "Goalkeeper",
      type: "bench",
      club: "Fenerbahçe S.K.",
      image:"https://media.gettyimages.com/id/2280076481/photo/brazil-portraits-fifa-world-cup-2026.jpg?s=594x594&w=gi&k=20&c=5CtS6Vo3g2xWKQEn9sMc9u8v6U9hZFOlVT4Fv1_tcg8=",
    },
    {
      name: "Marquinhos",
      position: "Defender",
      type: "starter",
      club: "PSG",
      image: "https://media.gettyimages.com/id/2280073327/photo/morristown-new-jersey-marquinhos-of-brazil-poses-for-a-portrait-during-the-official-fifa.jpg?s=612x612&w=0&k=20&c=z9X5m35gI6mYU6h-hwtGDF5QYAR_nYMMvd8AArOXDlc=",
    },
    {
      name: "Gabriel Magalhães",
      position: "Defender",
      type: "starter",
      club: "Arsenal",
      image: "https://media.gettyimages.com/id/2280073383/photo/morristown-new-jersey-gabriel-magalhaes-of-brazil-poses-for-a-portrait-during-the-official.jpg?s=612x612&w=0&k=20&c=8wpZRGmJa634BjxuTKwLZUosmjf_o7ZCBtJjiyEq8g8=",
    },
    {
      name: "Danilo",
      position: "Defender",
      type: "starter",
      club: "Flamengo",
      image: "https://media.gettyimages.com/id/2280073328/photo/morristown-new-jersey-danilo-santos-of-brazil-poses-for-a-portrait-during-the-official-fifa.jpg?s=612x612&w=0&k=20&c=LxX7YJe9xzrwKkqx-tiR9hV6HXw9CIYpzvt_l5T_gVc=",
      },
    {
      name: "Bruno Guimarães",
      position: "Midfielder",
      type: "starter",
      club: "Newcastle",
      image: "https://media.gettyimages.com/id/2280073341/photo/morristown-new-jersey-bruno-guimaraes-of-brazil-poses-for-a-portrait-during-the-official-fifa.jpg?s=612x612&w=0&k=20&c=i1lpWhjZD0JvvtlQnSruVaIsy0vw2NEEcGjK3GFVWHs="
},
{
      name: "casimaro",
      position: "Midfielder",
      type: "starter",
      club: "Manchester United",
      image: "https://media.gettyimages.com/id/2280073389/photo/morristown-new-jersey-casemiro-of-brazil-poses-for-a-portrait-during-the-official-fifa-world.jpg?s=612x612&w=0&k=20&c=jAIV9hKnASxskaFxYdROmmdQdZzvm44KnHCUCBtGhks=",
    },
    {
      name: "Lucas Paquetá",
      position: "Midfielder",
      type: "starter",
      club: "flamingo",
      image: "https://media.gettyimages.com/id/2280073363/photo/morristown-new-jersey-lucas-paqueta-of-brazil-poses-for-a-portrait-during-the-official-fifa.jpg?s=612x612&w=0&k=20&c=aWZfPwgIgDdoAceIsl5aitCvtiy_--CIvf8JaKvwzMk=",
    },
    {
      name: "Vinicius Jr",
      position: "Forward",
      type: "starter",
      club: "Real Madrid",
      image: "https://media.gettyimages.com/id/2280073380/photo/morristown-new-jersey-vinicius-junior-of-brazil-poses-for-a-portrait-during-the-official-fifa.jpg?s=612x612&w=0&k=20&c=HmbaEjc11HK1IL_NrFLpLSGEUOE0EEt65vXC9HsY8dE=",
    },
    {
      name: "neymar",
      position: "Forward",
      type: "starter",
      club: "Real Madrid",
      image: "https://media.gettyimages.com/id/2280073353/photo/morristown-new-jersey-neymar-jr-of-brazil-poses-for-a-portrait-during-the-official-fifa-world.jpg?s=612x612&w=0&k=20&c=wiDuK0cZsTyc_Hy8cnS4nSMs1PpIjH7pNqo7FScMuqg=",
    },
    {
      name: "Raphinha",
      position: "Forward",
      type: "starter",
      club: "Barcelona",
      image: "https://media.gettyimages.com/id/2280073347/photo/morristown-new-jersey-raphinha-of-brazil-poses-for-a-portrait-during-the-official-fifa-world.jpg?s=612x612&w=0&k=20&c=K5ZBrF0Ch1NaYYv2cIihJcbJlNYZMbeqTqsgSygc3Bs=",
    }
  ];

  const filtered = players.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());

    if (filter === "all") return matchSearch;
    if (filter === "starter") return p.type === "starter" && matchSearch;
    if (filter === "bench") return p.type === "bench" && matchSearch;

    return p.position === filter && matchSearch;
  });

  return (
    <div className="app">

      <h1>🇧🇷 Brazil National Team</h1>

      <input
        placeholder="Search Player..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <div className="buttons">

        <button onClick={()=>setFilter("all")}>All</button>

        <button onClick={()=>setFilter("Goalkeeper")}>
          Goalkeepers
        </button>

        <button onClick={()=>setFilter("Defender")}>
          Defenders
        </button>

        <button onClick={()=>setFilter("Midfielder")}>
          Midfielders
        </button>

        <button onClick={()=>setFilter("Forward")}>
          Forwards
        </button>

        <button onClick={()=>setFilter("starter")}>
          Starting XI
        </button>

        <button onClick={()=>setFilter("bench")}>
          Bench
        </button>

      </div>      <div className="staff">

        <div className="staff-card">
          <img
            src="https://media.gettyimages.com/id/2240246270/photo/seoul-south-korea-head-coach-carlo-ancelotti-of-brazil-looks-on-prior-to-the-international.jpg?s=612x612&w=0&k=20&c=rm_Wy6xbo71PD7RcPTk8jBin3TEK9yPYMEf6sRANlQY="
            alt=""
          />
          <h2>Coach</h2>
          <p>{coach}</p>
        </div>

        <div className="staff-card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1uPqJ7pg8OAv97UKrb5rpKH5oOo3sjdtc7lZpwYcesOUaFoVQMJrCU5Q8lmS8dgTeofDH34dI8oHOkrOuQ1pZKPiNAc6WuFTrr81BAs6rvw&s=10"
            alt=""
          />
          <h2>Sport Director</h2>
          <p>{director}</p>
        </div>

      </div>

      <h2 className="title">4-3-3 Formation</h2>

      <div className="formation">

        <div className="row">
          <div className="player">🇧🇷 Vinicius Jr</div>
          <div className="player">🇧🇷 neymar</div>
          <div className="player">🇧🇷 Raphinha</div>
        </div>

        <div className="row">
          <div className="player">🇧🇷 Paquetá</div>
          <div className="player">🇧🇷 Casemiro</div>
          <div className="player">🇧🇷 Bruno G.</div>
        </div>

        <div className="row">
          <div className="player">🇧🇷 Danilo</div>
          <div className="player">🇧🇷 Marquinhos</div>
          <div className="player">🇧🇷 Gabriel</div>
          <div className="player">🇧🇷 Alex Sandro</div>
        </div>

        <div className="row">
          <div className="goalkeeper">
            🇧🇷 Alisson
          </div>
        </div>

      </div>

      <h2 className="title">Players</h2>

      <div className="grid">

        {filtered.map((p, i) => (

          <div className="card" key={i}>

            <img src={p.image} alt={p.name} />

            <div className="info">

              <h3>{p.name}</h3>

              <p>{p.position}</p>

              <span>{p.club}</span>

              <h4>{p.type}</h4>

            </div>

          </div>

        ))}

      </div>

      <section className="achievements">

        <h2>🏆 Brazil Achievements</h2>

        <p>⭐ FIFA World Cup : 5</p>

        <p>🏅 Copa America : 9</p>

        <p>🥇 Confederations Cup : 4</p>

        <p>⚽ Olympic Gold : 2</p>

      </section>

      <section className="group">

        <h2>🌍 World Cup Group</h2>

        <h3>Brazil</h3>

        <h3>Scotland</h3>

        <h3>morocco</h3>

        <h3>Haity</h3>

      </section>

      <section className="match">

        <h2>Round Of 32</h2>

        <div className="vs">

          <div>
            <h1>🇧🇷</h1>
            <h2>Brazil</h2>
          </div>

          <h1>VS</h1>

          <div>
            <h1>🇯🇵</h1>
            <h2>Japan</h2>
          </div>

        </div>

        <button>Match Preview</button>

      </section>

    </div>
  );
}