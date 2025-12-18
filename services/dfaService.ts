import { DFAResult, DFAState, DFATransitionLog, VisaInput } from '../types';

/**
 * Automata Theory Integration:
 * This service implements a Deterministic Finite Automaton (DFA) to decide visa eligibility.
 * 
 * M = (Q, Σ, δ, q0, F)
 * Q (States): {START, AGE_CHECK, EDU_CHECK, EXP_CHECK, LANG_CHECK, ELIGIBLE_SKILLED, ELIGIBLE_SEASONAL, REJECTED}
 * Σ (Inputs): User attributes (Age, Degree, Experience, English Score)
 * q0 (Start): START
 * F (Final States): {ELIGIBLE_SKILLED, ELIGIBLE_SEASONAL, REJECTED}
 */
export const runVisaDFA = (input: VisaInput): DFAResult => {
  let currentState: DFAState = DFAState.START;
  const trace: DFATransitionLog[] = [];

  const transition = (to: DFAState, reason: string, inputVal: string): DFAState => {
    trace.push({
      fromState: currentState,
      toState: to,
      reason,
      input: inputVal
    });
    return to;
  };

  // Step 1: Age Check
  // Transition from START -> AGE_CHECK logic
  // Logic: Must be between 18 and 45
  if (currentState === DFAState.START) {
    if (input.age >= 18 && input.age <= 45) {
      currentState = transition(DFAState.AGE_CHECK, "Age is within valid working range (18-45).", `Age: ${input.age}`);
    } else {
      currentState = transition(DFAState.REJECTED, "Age is outside eligible limits.", `Age: ${input.age}`);
      return finalize(currentState, trace);
    }
  }

  // Step 2: Education Check
  // From AGE_CHECK -> EDU_CHECK
  if (currentState === DFAState.AGE_CHECK) {
    // We treat this as a branching node in the DFA.
    // If degree -> move to Experience check (Potential Skilled)
    // If no degree -> move to Language check (Potential Seasonal)
    if (input.hasDegree) {
      currentState = transition(DFAState.EDU_CHECK, "Degree holder. Pathway: Skilled Migration.", "Degree: Yes");
    } else {
      currentState = transition(DFAState.LANG_CHECK, "No Degree. Pathway: Seasonal Work.", "Degree: No");
    }
  }

  // Step 3: Experience Check (Only for Degree holders)
  if (currentState === DFAState.EDU_CHECK) {
    if (input.yearsExperience >= 2) {
      currentState = transition(DFAState.EXP_CHECK, "Sufficient experience (>2 years).", `Exp: ${input.yearsExperience}y`);
    } else {
      // Fallback to seasonal if experience is low but they have a degree
      currentState = transition(DFAState.LANG_CHECK, "Insufficient experience for Skilled. Checking Seasonal.", `Exp: ${input.yearsExperience}y`);
    }
  }

  // Step 4: Language Check (Common node)
  if (currentState === DFAState.EXP_CHECK) {
    if (input.ieltsScore >= 6.0) {
      currentState = transition(DFAState.ELIGIBLE_SKILLED, "High English proficiency. Eligible for Skilled Visa.", `IELTS: ${input.ieltsScore}`);
    } else {
      currentState = transition(DFAState.REJECTED, "IELTS too low for Skilled Visa.", `IELTS: ${input.ieltsScore}`);
    }
  } else if (currentState === DFAState.LANG_CHECK) {
    if (input.ieltsScore >= 4.5) {
      currentState = transition(DFAState.ELIGIBLE_SEASONAL, "Basic English proficiency. Eligible for Seasonal Visa.", `IELTS: ${input.ieltsScore}`);
    } else {
      currentState = transition(DFAState.REJECTED, "IELTS too low for Seasonal Visa.", `IELTS: ${input.ieltsScore}`);
    }
  }

  return finalize(currentState, trace);
};

const finalize = (finalState: DFAState, trace: DFATransitionLog[]): DFAResult => {
  let isEligible = false;
  let visaType: string | null = null;

  if (finalState === DFAState.ELIGIBLE_SKILLED) {
    isEligible = true;
    visaType = "Skilled Migrant Category / Subclass 189";
  } else if (finalState === DFAState.ELIGIBLE_SEASONAL) {
    isEligible = true;
    visaType = "Seasonal Worker / Subclass 417";
  }

  return {
    isEligible,
    visaType,
    trace,
    finalState
  };
};