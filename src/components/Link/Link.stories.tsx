import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Link } from "./Link";

const FIGMA_URL =
  "https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=232-1522";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "Airbnb text link — navigates to another page. Use Button for actions." } },
  },
  args: { href: "#", children: "Show more", variant: "default", size: "md", hasIcon: true, disabled: false, external: false },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "inline"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    hasIcon: { control: "boolean" },
    disabled: { control: "boolean" },
    external: { control: "boolean" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { variant: "default", hasIcon: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-link")).toBeInTheDocument();
  },
};

export const WithoutIcon: Story = {
  args: { variant: "default", hasIcon: false, children: "Terms of Service" },
};

export const Inline: Story = {
  args: { variant: "inline", hasIcon: false, children: "learn more about our policies" },
};

export const Disabled: Story = {
  args: { disabled: true, hasIcon: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toHaveAttribute("aria-disabled", "true");
    await expect(link).not.toHaveAttribute("href");
  },
};

export const External: Story = { args: { external: true, hasIcon: false } };

/** Every Figma variant side by side. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["default", "inline"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ width: 60, fontSize: 12, color: "#717171", textTransform: "capitalize" }}>{variant}</span>
          {(["sm", "md"] as const).map((size) => (
            <Link key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};
