// Сторінка «Про студраду»: адреса /about

import ShowMore from "@/components/ShowMore";
import { departments, whereToGo } from "@/data/departments";

export default function AboutPage() {
  return (
    <>
      <div className="page-intro">
        <h1>Про студраду</h1>
        <p>
          Студентська рада ІПСА — це студенти, які допомагають іншим навчатися, знаходити потрібну
          інформацію та проводити час разом.
        </p>
      </div>

      <section className="section">
        <h2>Наша місія</h2>
        <p className="mission">
          Зрозумілий цифровий простір, який спрощує адаптацію, об'єднує студентів і робить
          самоврядування прозорим.
        </p>
      </section>

      <section className="section">
        <h2>Відділи</h2>
        <ul className="departments">
          {departments.map((department) => (
            <li key={department.name}>
              <h3>{department.name}</h3>
              <p>{department.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2>Куди звертатися</h2>
        <ShowMore>
          <table>
            <thead>
              <tr>
                <th>Питання</th>
                <th>Відділ</th>
              </tr>
            </thead>
            <tbody>
              {whereToGo.map((row) => (
                <tr key={row.question}>
                  <td>{row.question}</td>
                  <td>{row.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ShowMore>
      </section>
    </>
  );
}
