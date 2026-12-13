import { renderToString } from "react-dom/server";
import App from "./App";

/** Usado só no build: gera o HTML da página para o Google ler sem precisar rodar JavaScript. */
export function render() {
  return renderToString(<App />);
}
