import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [quote, setQuote] = useState("Loading quote...");
  const [author, setAuthor] = useState("");
  const [page, setPage] = useState(1);

  const getrandomQuotes = async () => {
    const url = `https://api.freeapi.app/api/v1/public/quotes?page=${page}`;
    const options = { method: "GET", headers: { accept: "application/json" } };

    try {
      const response = await fetch(url, options);
      const fetchData = await response.json();
      const quoteList = fetchData.data.data;

      const fetchQuote = quoteList[0];

      setQuote(fetchQuote.content);
      setAuthor(fetchQuote.author);
    } catch (error) {
      console.error(error);
      setQuote("Failed to load quote!");
      setAuthor("");
    }
  };

  useEffect(() => {
    getrandomQuotes();
  }, [page]);

  return (
    <div>
      <h1>Random Quote Generator</h1>

      <h2>"{quote}"</h2>
      <h4>- {author}</h4>

      <button onClick={() => setPage(page + 1)}>Next Quote</button>
    </div>
  );
}

export default App;
