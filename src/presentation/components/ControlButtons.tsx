import { Pressable, Text, View } from 'react-native';
import { controlStyles } from '../styles/controls.styles.ts';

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
