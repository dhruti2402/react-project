
import Button from "./Button";

const QuantityControl = ({ quantity, onIncrease, onDecrease }) => {
    
    return (
        <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={onDecrease}>
                -
            </Button>

            <span className="font-semibold">{quantity}</span>

            <Button variant="secondary" onClick={onIncrease}>
                +
            </Button>
        </div>
    );
};

export default QuantityControl;
