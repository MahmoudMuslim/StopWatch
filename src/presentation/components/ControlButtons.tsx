// File: ControlButtons.tsx — Start/Pause/Reset/Lap/Undo pill buttons with enable rules.
// Purpose: single reusable Button enforces accessibility + disabled styling everywhere.

// Import: Pressable for touch handling, Text for labels, View for the wrapping row.
import { Pressable, Text, View } from 'react-native';
// Import: button row/pill/color styles.
import { controlStyles } from '../styles/controls.styles.ts';

// Type: props contract — current flags + one callback per action.
type Props = {
  running: boolean;
  canReset: boolean;
  canUndo: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onLap: () => void;
  onUndoLap: () => void;
};

// Component: one pill button — base style + color style + disabled override, a11y wired.
function Button({
  style,
  label,
  onPress,
  disabled = false,
}: {
  style: object;
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[controlStyles.button, style, disabled && controlStyles.disabled]}
    >
      <Text style={[controlStyles.text, disabled && controlStyles.disabledText]}>{label}</Text>
    </Pressable>
  );
}

// Component: the button row. Start disabled while running; Pause/Lap only while running;
// Reset only when there is something to clear; Undo appears only when laps exist.
export function ControlButtons({
  running,
  canReset,
  canUndo,
  onStart,
  onPause,
  onReset,
  onLap,
  onUndoLap,
}: Props) {
  return (
    <View style={controlStyles.row}>
      <Button style={controlStyles.start} label="Start" onPress={onStart} disabled={running} />
      <Button style={controlStyles.pause} label="Pause" onPress={onPause} disabled={!running} />
      <Button style={controlStyles.reset} label="Reset" onPress={onReset} disabled={!canReset} />
      <Button style={controlStyles.lap} label="Lap" onPress={onLap} disabled={!running} />
      {canUndo && <Button style={controlStyles.undo} label="Undo" onPress={onUndoLap} />}
    </View>
  );
}
