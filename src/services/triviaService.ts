const BASE_URL = "https://opentdb.com";
const CATEGORIES_URL = `${BASE_URL}/api_category.php`;
const QUESTIONS_URL = `${BASE_URL}/api.php`;

export interface Category {
  id: number;
  name: string;
}

export interface Question {
  category: string;
  type: "multiple" | "boolean";
  difficulty: "easy" | "medium" | "hard";
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

interface ApiResponse<T> {
  response_code: number;
  results: T[];
}

function decodeHtmlEntities(text: string): string {
  const txt = document.createElement("textarea");
  txt.innerHTML = text;
  return txt.value;
}

export async function getCategories(): Promise<Category[]> {
  try {
    const response = await fetch(CATEGORIES_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.trivia_categories as Category[];
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
}

export async function getQuestions(
  amount = 50,
  categoryId?: number,
  difficulty?: "easy" | "medium" | "hard"
): Promise<Question[]> {
  try {
    const params = new URLSearchParams({ amount: amount.toString() });
    if (categoryId) {
      params.append("category", categoryId.toString());
    }
    if (difficulty) {
      params.append("difficulty", difficulty);
    }
    const url = `${QUESTIONS_URL}?${params.toString()}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse<Question> = await response.json();
    if (data.response_code !== 0) {
      throw new Error(`API error! response_code: ${data.response_code}`);
    }

    const decodedResults = data.results.map((q) => ({
      ...q,
      question: decodeHtmlEntities(q.question),
      correct_answer: decodeHtmlEntities(q.correct_answer),
      incorrect_answers: q.incorrect_answers.map((ans) =>
        decodeHtmlEntities(ans)
      ),
    }));

    return decodedResults;
  } catch (error) {
    console.error("Error fetching questions:", error);
    throw error;
  }
}
