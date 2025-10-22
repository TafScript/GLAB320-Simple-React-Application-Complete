
export default function Number({type, phone}) {
    return (
        <div className='phone-num'>
            <div>
                <h3 className='type'>{type}</h3>
                <p className='number gray'>{phone}</p>
            </div>
            
        </div>
    );
}