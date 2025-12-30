
export default function Product({ params, }: {
    params: { categorys: string }
}) {
    return <h1>name {params.categorys}</h1>
}