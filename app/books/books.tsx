import Portfolio from '~/portfolio/portfolio';
import './books.css';
import { useOutletContext } from 'react-router';

export default function Greeting (props: any) {
    const metadata = Object.create(useOutletContext());
    const books = metadata.books;

    return (
        <div style={{padding: '20px'}}>
            { <Portfolio type='book' /> }
        </div>
    );
}