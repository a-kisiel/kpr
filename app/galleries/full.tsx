
import { useOutletContext } from 'react-router';
import Lightbox from '../lightbox/lightbox';
import './gallery.css';

export default function Full(props: any) {
    const metadata = Object.create(useOutletContext());
    const media = metadata.media;
    const pieces = metadata.pieces ?? [];

    const type = props.type ?? 'piece';

    let items = [];
    let folderPrefix = 'hashed_';
    
    if (!type || type === 'piece') {
        items = pieces;
    }
    if (type === 'book') {
        items = metadata.books;
        folderPrefix = 'books/';
    }
    if (type === 'sketch') {
        items = metadata.sketches;
        folderPrefix = 'sketches/';
    }

    const selectedMedia: number[] = [];
    if (props.params) {
        const mediaFilters = props.params.getAll('media')[0];
        mediaFilters?.split(',').forEach((m: string) => {
            if (m !== '')
                selectedMedia.push(+m);
        });
    }

    const lightboxes: any[] = [];

    if (items) {
        items.forEach((item: any) => {
            if (
                item.omitFromGallery || item.parent_id || item.parent_id ||
                (selectedMedia.length > 0 && !item.media.some((m:number) => selectedMedia.includes(m)))
            ) {
                return;
            }

            const parsedMedia: String[] = [];
            item.media.forEach((m: number) => {
                parsedMedia.push(media.find((medium: any) => medium.id === m));
            });

            lightboxes.push(<div className="box">
                <Lightbox
                    item={item}
                    type={type}
                    media={parsedMedia}
                />
            </div>);
        });
    }

    return (
        <div id='full-gallery' className='gallery-wrapper'>
            {lightboxes}
        </div>
    )
}