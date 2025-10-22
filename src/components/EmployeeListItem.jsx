
export default function EmployeeListItem({ name, position, imageSrc }) {
  return (
    <div className="employee-item">
      <img className="preview-pic" src={imageSrc} alt={`${name} Pic`} />
      <div className="preview">
        <h2 className="preview-name">{name}</h2>
        <p className="preview-position gray">{position}</p>
      </div>
    </div>
  );
}