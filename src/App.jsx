import { Suspense } from "react";
import "./App.css";

import Countries from "./components/Countries/Countries";
const countriesData = fetch(
  "https://openapi.programming-hero.com/api/all",
).then((res) => res.json());

function App() {
  return (
    <>
      <div>
        <h1>The world on the gooo..</h1>
        <Suspense fallback={<p>Countries data is loading....</p>}>
          <Countries countriesData={countriesData}></Countries>
        </Suspense>
      </div>
    </>
  );
}

export default App;
