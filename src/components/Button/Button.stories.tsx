import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=232-1522";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Airbnb button — initiates an action. Primary for main CTA, Secondary for alternative actions, Tertiary for low-emphasis actions." } },
  },
  args: { variant: "primary", size: "m", loading: false, children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    size: { control: "inline-radio", options: ["l", "m", "s"] },
    loading: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Tertiary: Story = {
  args: { variant: "tertiary" },
};

export const Loading: Story = {
  args: { variant: "primary", loading: true, children: "Loading" },
};

export const Disabled: Story = {
  args: { variant: "primary", disabled: true, children: "Disabled" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByTestId("ds-button");
    await userEvent.click(btn);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** Keyboard focus ring — Tab to this button to see the focus outline. */
export const Focus: Story = {
  args: { variant: "primary", children: "Focus me" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByTestId("ds-button");
    btn.focus();
    await userEvent.tab();
    await userEvent.tab();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** Every Figma variant side by side: Type × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["primary", "secondary", "tertiary"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ width: 80, fontSize: 12, color: "#717171", textTransform: "capitalize" }}>{variant}</span>
          {(["l", "m", "s"] as const).map((size) => (
            <Button key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/* Figma states (hover, pressed, focus, disabled) are handled by CSS pseudo-classes
   and the disabled/loading props — not separate story variants. */
