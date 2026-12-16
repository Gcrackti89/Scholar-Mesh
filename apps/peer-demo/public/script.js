const dataUrl = new URL("./demo-opportunities.json", import.meta.url);

export const App = {
  page: {
    async search(query = "") {
      const response = await fetch(dataUrl);
      if (!response.ok) throw new Error("Demo catalogue is unavailable.");
      const data = await response.json();
      const q = String(query).toLowerCase();
      return data.filter((item) =>
        `${item.title} ${item.academic_fields.join(" ")}`
          .toLowerCase()
          .includes(q),
      );
    },
    async getState() {
      return {
        label: "DEMO FIXTURE ONLY",
        opportunities: await this.search(""),
      };
    },
  },
};
