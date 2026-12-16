function actions() {
  return window.ScholarMeshActions ?? {};
}

export const App = {
  page: {
    async invoke(name, args) {
      const action = actions()[name];
      if (!action)
        return {
          ok: false,
          reason: "ScholarMesh actions have not initialized.",
        };
      return await action(args);
    },
    getState() {
      return { label: "DEMO FIXTURES", actionNames: Object.keys(actions()) };
    },
  },
};
