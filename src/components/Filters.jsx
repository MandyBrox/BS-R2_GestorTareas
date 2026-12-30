function Filters({ filter, setFilter }){

    return(
        <div className="btn-group">
            <button type="button" className={`btn ${filter === "todas" ? "btn-purple" : "btn-outline-purple"}`}
            onClick={() => setFilter("todas")}>
                Todas
            </button>
            <button type="button" className={`btn ${filter === "pendientes" ? "btn-purple" : "btn-outline-purple"}`}
            onClick={() => setFilter("pendientes")}>
                Pendientes
            </button>
            <button type="button" className={`btn ${filter === "completadas" ? "btn-purple" : "btn-outline-purple"}`}
            onClick={() => setFilter("completadas")}>
                Completadas
            </button>
        </div>

    )
}

export default Filters