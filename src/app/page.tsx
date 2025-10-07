"use client";

import { useState, useReducer } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Delete } from "lucide-react";

const INTEGER_FORMATTER = new Intl.NumberFormat("en-us", {
  maximumFractionDigits: 0,
});

function formatOperand(operand: string | null) {
  if (operand == null) return "";
  const [integer, decimal] = operand.split(".");
  if (decimal == null) return INTEGER_FORMATTER.format(parseInt(integer));
  return `${INTEGER_FORMATTER.format(parseInt(integer))}.${decimal}`;
}

const Actions = {
  ADD_DIGIT: "add-digit",
  CHOOSE_OPERATION: "choose-operation",
  CLEAR: "clear",
  DELETE_DIGIT: "delete-digit",
  EVALUATE: "evaluate",
};

type State = {
  currentOperand: string | null;
  previousOperand: string | null;
  operation: string | null;
  overwrite?: boolean;
};

type Action = {
  type: string;
  payload?: {
    digit?: string;
    operation?: string;
  };
};

function reducer(state: State, { type, payload }: Action): State {
  switch (type) {
    case Actions.ADD_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          currentOperand: payload?.digit || null,
          overwrite: false,
        };
      }
      if (payload?.digit === "0" && state.currentOperand === "0") {
        return state;
      }
      if (payload?.digit === "." && state.currentOperand?.includes(".")) {
        return state;
      }
      return {
        ...state,
        currentOperand: `${state.currentOperand || ""}${payload?.digit}`,
      };
    case Actions.CHOOSE_OPERATION:
      if (state.currentOperand == null && state.previousOperand == null) {
        return state;
      }

      if (state.currentOperand == null) {
        return {
          ...state,
          operation: payload?.operation || null,
        };
      }

      if (state.previousOperand == null) {
        return {
          ...state,
          operation: payload?.operation || null,
          previousOperand: state.currentOperand,
          currentOperand: null,
        };
      }
      return {
        ...state,
        previousOperand: evaluate(state),
        operation: payload?.operation || null,
        currentOperand: null,
      };
    case Actions.CLEAR:
      return {};
    case Actions.DELETE_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          overwrite: false,
          currentOperand: null,
        };
      }
      if (state.currentOperand == null) return state;
      if (state.currentOperand.length === 1) {
        return { ...state, currentOperand: null };
      }
      return {
        ...state,
        currentOperand: state.currentOperand.slice(0, -1),
      };
    case Actions.EVALUATE:
      if (
        state.operation == null ||
        state.currentOperand == null ||
        state.previousOperand == null
      ) {
        return state;
      }
      return {
        ...state,
        overwrite: true,
        previousOperand: null,
        operation: null,
        currentOperand: evaluate(state),
      };
    default:
      return state;
  }
}

function evaluate({ currentOperand, previousOperand, operation }: State): string {
  const prev = parseFloat(previousOperand || "0");
  const current = parseFloat(currentOperand || "0");
  if (isNaN(prev) || isNaN(current)) return "";
  let computation: number = 0;
  switch (operation) {
    case "+":
      computation = prev + current;
      break;
    case "-":
      computation = prev - current;
      break;
    case "*":
      computation = prev * current;
      break;
    case "÷":
      computation = prev / current;
      break;
  }
  return computation.toString();
}

export default function Home() {
  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(
    reducer,
    { currentOperand: "0", previousOperand: null, operation: null }
  );

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <Card className="w-full max-w-xs shadow-2xl bg-card border-none">
        <CardContent className="p-4">
          <div className="mb-4 flex h-28 flex-col items-end justify-end rounded-lg bg-background p-4">
            <div className="text-2xl text-foreground/75 break-words text-right">
              {formatOperand(previousOperand)} {operation}
            </div>
            <div className="text-5xl text-foreground break-all text-right">
              {formatOperand(currentOperand)}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <Button
              variant="secondary"
              className="h-16 text-2xl"
              onClick={() => dispatch({ type: Actions.CLEAR })}
            >
              AC
            </Button>
            <Button
              variant="secondary"
              className="h-16"
              onClick={() => dispatch({ type: Actions.DELETE_DIGIT })}
            >
              <Delete className="h-7 w-7" />
            </Button>
            <Button
              variant="accent"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({
                  type: Actions.CHOOSE_OPERATION,
                  payload: { operation: "÷" },
                })
              }
            >
              ÷
            </Button>
            <Button
              variant="accent"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({
                  type: Actions.CHOOSE_OPERATION,
                  payload: { operation: "*" },
                })
              }
            >
              *
            </Button>

            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "7" } })
              }
            >
              7
            </Button>
            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "8" } })
              }
            >
              8
            </Button>
            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "9" } })
              }
            >
              9
            </Button>
            <Button
              variant="accent"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({
                  type: Actions.CHOOSE_OPERATION,
                  payload: { operation: "-" },
                })
              }
            >
              -
            </Button>

            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "4" } })
              }
            >
              4
            </Button>
            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "5" } })
              }
            >
              5
            </Button>
            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "6" } })
              }
            >
              6
            </Button>
            <Button
              variant="accent"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({
                  type: Actions.CHOOSE_OPERATION,
                  payload: { operation: "+" },
                })
              }
            >
              +
            </Button>

            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "1" } })
              }
            >
              1
            </Button>
            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "2" } })
              }
            >
              2
            </Button>
            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "3" } })
              }
            >
              3
            </Button>

            <Button
              variant="accent"
              className="row-span-2 h-full text-2xl"
              onClick={() => dispatch({ type: Actions.EVALUATE })}
            >
              =
            </Button>

            <Button
              variant="primary"
              className="col-span-2 h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "0" } })
              }
            >
              0
            </Button>
            <Button
              variant="primary"
              className="h-16 text-2xl"
              onClick={() =>
                dispatch({ type: Actions.ADD_DIGIT, payload: { digit: "." } })
              }
            >
              .
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
