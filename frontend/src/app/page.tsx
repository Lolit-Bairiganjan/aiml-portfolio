
interface AboutData {
  Name: string;
  College: string;
}

export default async function Home() {
  const aboutData = await fetch("http://localhost:8000/about");
  const dataJson: AboutData = await aboutData.json();

  return (
    <div>
      <ul>
        <li key={dataJson.Name}>{dataJson.Name} - {dataJson.College}</li>
      </ul>
    </div>
  );
}
