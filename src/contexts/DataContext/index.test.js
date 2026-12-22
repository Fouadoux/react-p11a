import { render, screen } from "@testing-library/react";
import { DataProvider, api, useData } from "./index";

const originalLoadData = api.loadData;

describe("When a data context is created", () => {
  it("a call is executed on the events.json file", async () => {
    api.loadData = jest.fn().mockReturnValue({ result: "ok" });
    const Component = () => {
      const { data } = useData();
      return <div>{data?.result}</div>;
    };
    render(
      <DataProvider>
        <Component />
      </DataProvider>
    );
    const dataDisplayed = await screen.findByText("ok");
    expect(dataDisplayed).toBeInTheDocument();
  });

  describe("and the events call failed", () => {
    it("the error is dispatched", async () => {
      window.console.error = jest.fn();
      api.loadData = jest.fn().mockRejectedValue("error on calling events");

      const Component = () => {
        const { error } = useData();
        return <div>{error}</div>;
      };
      render(
        <DataProvider>
          <Component />
        </DataProvider>
      );
      const dataDisplayed = await screen.findByText("error on calling events");
      expect(dataDisplayed).toBeInTheDocument();
    });
  });
  it("no data is displayed before the call is resolved", async () => {
    api.loadData = jest.fn().mockReturnValue({ result: "ok" });
    const Component = () => {
      const { data } = useData();
      return <div>{data?.result}</div>;
    };
    render(
      <DataProvider>
        <Component />
      </DataProvider>
    );
    expect(screen.queryByText("ok")).not.toBeInTheDocument(); // pas encore là
    await screen.findByText("ok");
  });

  it("the data is loaded only once when the call succeeds", async () => {
    const result = jest.fn().mockResolvedValue({ result: "ok" });
    api.loadData = result;
    const Component = () => {
      const { data } = useData();
      return <div>{data?.result}</div>;
    };
    render(
      <DataProvider>
        <Component />
      </DataProvider>
    );
    expect(screen.queryByText("ok")).not.toBeInTheDocument();
    await screen.findByText("ok");
    expect(result).toHaveBeenCalledTimes(1);
  });

  it("api.loadData fetches events.json and returns its content", async () => {
    api.loadData = originalLoadData;
    global.fetch = jest.fn().mockResolvedValue({
      json: () => Promise.resolve({ ok: true }),
    });
    const result = await api.loadData();

    expect(fetch).toHaveBeenCalledWith("/events.json");
    expect(result).toEqual({ ok: true });
  });
});
