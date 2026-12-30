function Filters({ setFilter }){

    return(
        <div className="btn-group">
            <button type="button" className="btn btn-outline-primary"
            onClick={() => setFilter("todas")}>
                Todas
            </button>
            <button type="button" className="btn btn-outline-primary"
            onClick={() => setFilter("pendientes")}>
                Pendientes
            </button>
            <button type="button" className="btn btn-outline-primary"
            onClick={() => setFilter("completadas")}>
                Completadas
            </button>
        </div>

    )
}

export default Filters