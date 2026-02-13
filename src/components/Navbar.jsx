import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import BudgetContext from "../context/BudgetContext";

function NavBar() {
    const { budgetMode, setBudgetMode } = useContext(BudgetContext);

    return (
        <nav id="nav-fix" className="navbar navbar-dark bg-secondary">
            <div className='container d-flex justify-content-between align-items-center'>
                <img id="logo-nav" src="/img/logo.png" alt="logoFakeStore" />
                <div className="d-flex gap-3">
                    <NavLink className="btn btn-dark" to="/products">Prodotti</NavLink>
                    <NavLink className="btn btn-dark" to="/">HomePage</NavLink>
                    <NavLink className="btn btn-dark" to="/about">About</NavLink>
                </div>
                <button
                    className={`btn btn-budget ${budgetMode ? "btn-danger" : "btn-success"}`}
                    onClick={() => setBudgetMode(!budgetMode)}>
                    {budgetMode ? "Disattiva Modalità Budget" : "Attiva Modalità Budget"}
                </button>
            </div>
        </nav >
    )
}

export default NavBar;