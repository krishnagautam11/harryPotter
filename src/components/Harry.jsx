import { useState, useEffect } from "react"
import { HarryCards } from "./HarryCards";
import Skeleton from "react-loading-skeleton";
import { SkeletonCard } from "./SkeletonCard/SkeletonCard";

export const Harry = () => {

    const SKELETON_COUNT = 8;

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {


            try {

                const harryApi = await fetch("https://hp-api.onrender.com/api/characters/students");

                if (!harryApi.ok) {
                    throw new Error(`${harryApi.status}`);
                }

                const response = await harryApi.json();
                setData(response);

                console.log(response);

            } catch (error) {
                setError(error);
                console.log(error);

            } finally {
                setLoading(false);

            }
        }

        fetchData()


    }, [])

    return (
        <div className="harry-wrapper container">

            <h2>Harry Potter - Pedia</h2>

            {loading ? (
                <div className="cards-wrapper">
                    <ul className="cards">
                      
                        {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
                            <SkeletonCard key={index} />
                        ))}
                    </ul>
                </div>
            ) : error ? (
                <p className="error-message">Error fetching data: {error.message}</p>
            ) : (
                <HarryCards data={data} />
            )}

            {/* {loading ? ( <Skeleton  />) : (
                <HarryCards data={data} />
            )} */}

        </div>
    )
}