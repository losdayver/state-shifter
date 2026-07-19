type StateKey = string | symbol;
/** Declarations */
export type StateShifterBehavior<Config extends StateShifterConfig> = {
    onEnter?: (from: keyof Config["transitionGraph"] | null, params?: any) => void | Promise<void>;
    onExit?: (to: keyof Config["transitionGraph"]) => void | Promise<void>;
    eventHandler?: Config["behaviorEventHandler"];
};
export type StateShifterBehaviors<Config extends StateShifterConfig> = {
    [K in keyof Config["transitionGraph"]]?: StateShifterBehavior<Config>;
};
export type StateShifterConfig<Transitions extends TransitionGraph = TransitionGraph, EventHandler extends (...args: any[]) => unknown = (...args: any[]) => void> = {
    transitionGraph: Transitions;
    behaviorEventHandler: EventHandler;
};
export type TransitionGraph = Record<StateKey, readonly StateKey[]>;
export declare abstract class StateShifterBehaviorBase<Config extends StateShifterConfig> implements StateShifterBehavior<Config> {
    eventHandler?: Config["behaviorEventHandler"];
    onEnter?: (from: keyof Config["transitionGraph"] | null, params?: any) => void | Promise<void>;
    onExit?: (to: keyof Config["transitionGraph"]) => void | Promise<void>;
}
/** Use this to construct complex types */
export type InferStateShifterTypes<Config extends StateShifterConfig> = {
    StateShifter: StateShifter<Config>;
    Behaviors: StateShifterBehaviors<Config>;
    Behavior: StateShifterBehavior<Config>;
    BehaviorEventHandler: Config["behaviorEventHandler"];
    TransitionGraph: Config["transitionGraph"];
    Config: Config;
};
/** Implementations */
export declare class StateShifter<Config extends StateShifterConfig> {
    private initialState;
    private transitionGraph;
    private behaviors;
    private currentState;
    private started;
    constructor(initialState: keyof Config["transitionGraph"], transitionGraph: Config["transitionGraph"], behaviors: StateShifterBehaviors<Config>, 
    /** Invoke "start" method in constructor */
    implicitStart?: boolean);
    start: () => Promise<void>;
    getCurrentState: () => keyof Config["transitionGraph"] | null;
    dispatchEvent(...args: Parameters<Config["behaviorEventHandler"]>): void;
    /** Check if shift is possible */
    canShift(from: keyof Config["transitionGraph"] | null, to: keyof Config["transitionGraph"]): boolean;
    /** Transition or "shift" to another state */
    shiftTo<Params = unknown, ReturnT = unknown>(to: keyof Config["transitionGraph"], params?: Params): Promise<ReturnT | undefined>;
}
export {};
