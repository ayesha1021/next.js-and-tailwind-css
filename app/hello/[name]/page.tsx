type PageProps ={
    params: Promise <{
        name: string;
    }>;
};

    export default async function  HelloPage({
        params,
    }: PageProps){
        const {name} =await params;
        return(
            <div>
                <h1>Hello, {name} !</h1>
            </div>

        );
    }

//     export function generateStaticParams() {
//   return [
//     { name: "Ayesha" },
//   ];
// }