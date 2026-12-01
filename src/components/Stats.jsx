import Counter from "./Counter";

const stats = [
  { n: 400, label: "+ students led as Activity Leader" },
  { n: 4, label: "featured projects shipped" },
];

export default function Stats() {
  return (
    <div className="wrap">
      <div className="stats rv">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <Counter to={s.n} />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// import Counter from "./Counter";

// const stats = [
//   { n: 50, label: "+ access reviews at TD" },
//   { n: 400, label: "+ students led as Activity Leader" },
//   { n: 40, label: "+ orientation events coordinated" },
//   { n: 4, label: "featured projects shipped" },
// ];

// export default function Stats() {
//   return (
//     <div className="wrap">
//       <div className="stats rv">
//         {stats.map((s) => (
//           <div className="stat" key={s.label}>
//             <Counter to={s.n} />
//             <span>{s.label}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
