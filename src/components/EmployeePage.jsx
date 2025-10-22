
import Header from './Header';
import Profile from './Profile';
import Number from './Number';

export default function EmployeePage() {
    return (
        <div className='page'>
            <Header />
            <Profile />
            <Number type="Call Office" phone="781-000-0002" />
            <Number type="Call Mobile" phone="123-456-7892"/>
            <Number type="SMS" phone="781-653-5312"/>
            <Number type="Emergency" phone="781-111-3212"/>
        </div>
    );
}