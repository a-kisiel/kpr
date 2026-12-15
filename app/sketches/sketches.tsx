import './sketches.css';
import Full from '../galleries/full';
import { useOutletContext } from 'react-router';

export default function Greeting (props: any) {
    const metadata = Object.create(useOutletContext());
    const sketches = metadata.sketches;

    return (
        <div style={{padding: '20px'}}>
            <Full items={sketches} type='sketch'/>
        </div>
    );
}