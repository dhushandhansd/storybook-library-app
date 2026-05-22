
import Button from '../Button';
import { userEvent, within, expect, fn } from '@storybook/test';

export default {
    title: "Button",
    component: Button,
    argTypes: {
        onClick: {action: 'clicked`'}
    },
    args: {
        onClick: fn()
    },
    tags: ['autodocs'],
}

export const BuyNow = {
    args: {
        label: "Buy it Now",
        varient: "primary"
    },
}


export const BuyNowAutoClickTest = {
    args: {
        label: "Buy it Now",
        varient: "primary"
    },
    play: async({canvasElement, args, step}) => {
        const canvas = within(canvasElement);

        const button = canvas.getByRole('button');

        await userEvent.click(button);

        await expect(args.onClick).toHaveBeenCalled();
        
        await expect(button).toHaveTextContent("Order Confirmed");

        await step('Check button pointer events', async () => {
            const styles = window.getComputedStyle(button);
            await expect(styles.pointerEvents).toBe('none');
        })
    }
}

export const Secondary = {
    args: {
        label: "Add to Cart",
        varient: "secondary"
    }
}

export const WithIcon = {
    args: {
        label: "Add to Watchlist",
        varient: "secondary",
        icon: 'heart'
    }
}

export const Loading = {
    args: {
        label: "Loading...",
        varient: "secondary",
        icon: 'loading'
    },
    play: async({canvasElement, args}) => {
        const canvas = within(canvasElement);

        const button = canvas.getByRole('button');

        await expect(button).toBeDisabled();

        await expect(button).toHaveClass(/loading/);
        // await expect(button).toHaveTextContent("Loading");
    }
}

export const Success = {
    args: {
        label: "Success",
        varient: "primary",
        icon: 'success'
    }
}