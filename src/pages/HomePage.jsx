import { useContext } from "react";
import BudgetContext from "../context/BudgetContext";

function HomePage() {
    const budget = useContext(BudgetContext)
    return (
        <div className="text-primary">
            <h1>HomePage</h1>
            <p>Dati budget: {budget.count}</p>
        </div>
    );
}

export default HomePage