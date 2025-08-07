export default function ShowWinner({winner, xIsNext}){
    let status;
    if (winner) {
        status = `O ${winner} é o vencedor.!`
    }
    if(!winner){
        status = `Próximo jogador ${xIsNext ? 'X' : "O"}`
    }

    return (
        <>
            <div className="status">{status}</div>
        </>
    )
}
    