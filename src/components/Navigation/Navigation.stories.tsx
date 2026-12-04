import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["full", "compact", "detailed"],
    },
  },
  args: {
    onLogoClick: fn(),
    onSearch: fn(),
    onHostClick: fn(),
    onProfileClick: fn(),
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Full: Story = {
  args: {
    variant: "full",
    hasNotifications: true,
  },
};

export const Compact: Story = {
  args: {
    variant: "compact",
    searchPlaceholder: "Anywhere | Any week | Add guests",
  },
};

export const Detailed: Story = {
  args: {
    variant: "detailed",
    searchFields: {
      where: "Search destinations",
      checkin: "Add dates",
      checkout: "Add dates",
      who: "Add guests",
    },
  },
};
