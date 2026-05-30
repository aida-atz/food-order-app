import { use, useEffect } from "react";
import useHttp from "../hooks/useHttp";
import Meal from "./Meal";
import Error from "./UI/Error";
const requestConfig = {};
export default function Meals() {
  const {
    data: meals,
    isLoading,
    error,
  } = useHttp("http://localhost:3000/meals", requestConfig, []);
  if (isLoading) {
    return <p>Fetching Meals ...</p>;
  }
  if (error) {
    return <Error title="Failed to fetch meals" message={error} />;
  }
  return (
    <ul id="meals">
      {meals && meals.map((meal) => <Meal key={meal.id} meal={meal} />)}
    </ul>
  );
}
