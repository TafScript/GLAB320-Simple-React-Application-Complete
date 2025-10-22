
import EmployeeListItem from './EmployeeListItem.jsx';

const employees = [
  {
    name: "Tommy Pickles",
    position: "Frontend Developer",
    imageSrc: "/images/tommypickles.jpg"
  },
  {
    name: "Chuckie Finster",
    position: "QA Engineer",
    imageSrc: "/images/chuckiefinster.jpg"
  },
  {
    name: "Angelica Pickles",
    position: "UX Designer",
    imageSrc: "/images/angelicapickles.jpg"
  },
  {
    name: "Phil DeVille",
    position: "DevOps Engineer",
    imageSrc: "/images/phildeville.jpg"
  },
  {
    name: "Lil DeVille",
    position: "Accessibility Advocate",
    imageSrc: "/images/lildeville.jpg"
  },
  {
    name: "Susie Carmichael",
    position: "Developer Advocate",
    imageSrc: "/images/susiecarmichael.jpg"
  }
];

export default function EmployeeList() {
  return (
    <div className="employee-list">
      {employees.map((employee, index) => (
        <EmployeeListItem
          key={index}
          name={employee.name}
          position={employee.position}
          imageSrc={employee.imageSrc}
        />
      ))}
    </div>
  );
}