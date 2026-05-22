import { useState } from 'react';
import { Button, Card } from 'sd-ui-library';
import styles from "./Home.module.scss"
import { mockData } from '../../util/constant';
import { useNavigate } from 'react-router-dom';
import useGetLocalStorageValue from '../../util/hooks/useGetLocalStorageValue';


const Home = () => {
    const navigate = useNavigate();
    const [pageTitle, setPageTitle] = useState("Shree's Notes")
    const [buttonVarient, setButtonVarient] = useState<'primary' | 'loading' | 'success' | 'secondary'>('primary')

    const {localStorageValue} = useGetLocalStorageValue();
    const goToCreateRoute = () => {
        navigate(`/create`)
    }
    

    const RenderNotes = () => {
        if(localStorageValue) {
            return localStorageValue.map((item, index) => {
                const onClickHandler = () => {
                    navigate(`/view/${item.id}`);
                }
                return <Card key={index} label={item.title} tags={item.tags} onClick={onClickHandler}/>
            })
        } else {
            return <p className={styles.emptyListText}>Notes Empty</p>
        }
    }
    
    return <div className={styles.homeContainer}>
        <p> {pageTitle} </p>
        <Button label="Create" varient={buttonVarient} onClick={() => goToCreateRoute()}/>
        <RenderNotes/>
    </div>
}

export default Home;