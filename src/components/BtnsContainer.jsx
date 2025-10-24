import styles from './BtnsContainer.module.css'
const BtnsContainer = ({ onBtnClick }) => {
    const btnsName = ['**', '%', '(', ')', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '00', '.', '/', '*', '+', '-', 'C', '=',]

    return (
        <div className={styles.btnsContainer}>
            {btnsName.map((item) => {
                return (<button key={item} className={styles.btn} onClick={() => onBtnClick(item)}>{item}</button>);
            })}
        </div>
    );
}

export default BtnsContainer;

