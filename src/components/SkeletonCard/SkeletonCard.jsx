import Skeleton from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css'; 


const TEXT_LINES = Array.from({ length: 8 }); 

export const SkeletonCard = ({ houseName = 'no-house' }) => {
    
  
    const changingBorder = `card card-${houseName.toLowerCase()}`;

    return (
        <li className={changingBorder}> 
          
            <Skeleton 
                circle={false} 
                height={200} 
                style={{ width: '100%', marginBottom: '10px' }} 
            /> 
            
            <div className="card-text">
              
                {TEXT_LINES.map((_, index) => (
                    <p key={index}>
                      
                        <Skeleton width={index === 0 ? '80%' : '60%'} />
                    </p>
                ))}
            </div>
        </li>
    );
};