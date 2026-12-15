import { useOutletContext, useSearchParams } from 'react-router';
import Collection from '../galleries/collection';
import Date from '../galleries/date';
import Full from '../galleries/full';
import Select from 'react-select';
import './portfolio.css';

function Gallery(mode: String, type = '', params: any) {
    if (mode === 'collection')
        return <Collection />;
    if (mode === 'date')
        return <Date />;
    return <Full type={type} params={params} />;
};

export default function Portfolio(props: any) {
    const metadata = useOutletContext();
    const [params, setParams] = useSearchParams();
    const mode = params.get('mode') ?? 'full';

    const type = props.type;

    const media = metadata.media;
    
    const selected = params.getAll('media');
    const selectedIDs: number[] = [];
    if (selected && selected[0])
        selected[0].split(',').forEach(s => {
            selectedIDs.push(+s);
        });
        
    const selectedOptions: any[] = [];
    const selectOptions: any[] = [];
    if (media) {
        media.forEach((medium: any) => {
            if (type === 'book' && medium.type !== 2)
                return;
            const option = {
                value: medium.id,
                label: medium.title
            };
            selectOptions.push(option);
            if (selectedIDs.includes(+medium.id))
                selectedOptions.push(option);
        });
    }

    const changeFilter = (values: any) => {
        const filters: any[] = [];
        Object.keys(values).forEach(vk => {
            filters.push(values[vk].value);
        });
        params.set("mode", "full");
        params.set("media", filters);
        setParams(params);
    }

    return (
        <div id='portfolio'>
            <div id='portfolio-header'>
                { (mode === 'full' || type === 'books') &&
                    <div className='filter-wrapper'>
                        <Select
                            id='selector'
                            isMulti
                            placeholder='All Materials'
                            onChange={changeFilter}
                            options={selectOptions}
                            value={selectedOptions}
                            theme={(theme) => ({
                                ...theme,
                                borderRadius: '5px',
                                colors: {
                                    ...theme.colors,
                                    primary25: '#CED4DA',
                                    danger: '#F8F9FA',
                                    dangerLight: '#F22',
                                    neutral0: '#E9ECEF',
                                    neutral10: '#CED4DA',
                                    neutral80: '#343A40'
                                }
                            })}
                        />
                    </div>
                }
                <div>{Gallery(mode, type, params)}</div>
            </div>
            <div className='clear'></div>
        </div>
    )
}