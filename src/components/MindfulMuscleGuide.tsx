import React, { useState, Suspense } from 'react';
import { View, Text, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Canvas, ThreeEvent } from '@react-three/fiber'; // Changed from /native to match standard R3F usage with Expo
import { OrbitControls, useGLTF } from '@react-three/drei/native';
import styled from 'styled-components/native';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { COLORS } from '../theme/colors';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}

// --- Styled Components ---

const Container = styled.View`
  flex: 1;
  background-color: ${COLORS.LavenderFog};
`;

const CanvasContainer = styled.View`
  flex: 3; /* Top 60% approx */
  background-color: #e0d0e0; /* Slightly darker than background for contrast */
`;

const InfoSheet = styled.View`
  flex: 2; /* Bottom 40% approx */
  background-color: ${COLORS.Eggshell};
  border-top-left-radius: 30px;
  border-top-right-radius: 30px;
  padding: 30px;
  shadow-color: #000;
  shadow-offset: 0px -5px;
  shadow-opacity: 0.1;
  shadow-radius: 10px;
  elevation: 10;
`;

const MuscleTitle = styled.Text`
  font-size: 28px;
  font-weight: 700;
  color: ${COLORS.Ganache};
  margin-bottom: 10px;
`;

const MuscleDescription = styled.Text`
  font-size: 16px;
  color: ${COLORS.Ganache};
  line-height: 24px;
  margin-bottom: 20px;
  opacity: 0.8;
`;

const GuideLabel = styled.Text`
  font-size: 14px;
  font-weight: 600;
  color: ${COLORS.MutedTeal};
  text-transform: uppercase;
  margin-bottom: 5px;
`;

const MindfulText = styled.Text`
  font-size: 16px;
  font-style: italic;
  color: ${COLORS.BurntPeach};
`;

// --- 3D Dummy Model (Programmatic Yoga Pose) ---
// Replacing .glb with geometric shapes for immediate testing

const DummyYogaPose = ({ onSelectMuscle, selectedMuscle }: any) => {
    // Common material props
    const getMaterialColor = (partName: string) =>
        selectedMuscle === partName ? COLORS.BurntPeach : '#8E8E93';

    return (
        <group position={[0, -1, 0]} scale={[1.2, 1.2, 1.2]}>
            {/* Head */}
            <mesh position={[0, 2.5, 0]}>
                <sphereGeometry args={[0.4, 32, 32]} />
                <meshStandardMaterial color="#D1D1D6" />
            </mesh>

            {/* Torso (Erector Spinae) */}
            <mesh
                position={[0, 1, 0]}
                onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelectMuscle('Spine'); }}
            >
                <cylinderGeometry args={[0.4, 0.4, 2.5, 32]} />
                <meshStandardMaterial color={getMaterialColor('Spine')} />
            </mesh>

            {/* Left Leg (Hamstrings) - Angled for a pose */}
            <mesh
                position={[-0.6, -1.0, 0.5]}
                rotation={[0.5, 0, -0.2]}
                onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelectMuscle('Hamstrings'); }}
            >
                <capsuleGeometry args={[0.2, 2.0, 8, 16]} />
                <meshStandardMaterial color={getMaterialColor('Hamstrings')} />
            </mesh>

            {/* Right Leg (Quadriceps) */}
            <mesh
                position={[0.6, -1.0, -0.5]}
                rotation={[-0.5, 0, 0.2]}
                onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelectMuscle('Quadriceps'); }}
            >
                <capsuleGeometry args={[0.2, 2.0, 8, 16]} />
                <meshStandardMaterial color={getMaterialColor('Quadriceps')} />
            </mesh>

            {/* Arms (Deltoids) */}
            <mesh
                position={[0, 2.0, 0]}
                rotation={[0, 0, 1.57]} // Horizontal arms
                onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelectMuscle('Deltoids'); }}
            >
                <capsuleGeometry args={[0.15, 3.0, 8, 16]} />
                <meshStandardMaterial color={getMaterialColor('Deltoids')} />
            </mesh>
        </group>
    );
};

// --- Main Component ---

const MindfulMuscleGuide = () => {
    const [selectedMuscle, setSelectedMuscle] = useState<string | null>(null);

    const handleSelectMuscle = (muscleName: string) => {
        // Haptic Feedback
        const options = {
            enableVibrateFallback: true,
            ignoreAndroidSystemSettings: false,
        };
        ReactNativeHapticFeedback.trigger("impactLight", options);

        // Update State
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setSelectedMuscle(muscleName);
    };

    const getMuscleInfo = (id: string | null) => {
        switch (id) {
            case 'Hamstrings':
                return {
                    title: 'Hamstrings',
                    desc: 'Located at the back of your thighs. Stretches here release tension from sitting all day.',
                    guide: 'Inhale deeply, and as you exhale, feel the tension melting away from your legs.',
                };
            case 'Quadriceps':
                return {
                    title: 'Quadriceps',
                    desc: 'The large muscles at the front of your thigh. Key for stability and grounding.',
                    guide: 'Feel the strength and heat building in your thighs, grounding you to the earth.',
                };
            case 'Spine':
                return {
                    title: 'Erector Spinae',
                    desc: 'Muscles running along your spine. Keeping them lengthened improves posture.',
                    guide: 'Imagine a string pulling the crown of your head up, lengthening your spine.',
                };
            case 'Deltoids':
                return {
                    title: 'Deltoids',
                    desc: 'Your shoulder muscles. Relaxing them reduces neck strain.',
                    guide: 'Roll your shoulders back and down. Let go of the weight of the world.',
                };
            default:
                return {
                    title: 'Select a Muscle',
                    desc: 'Rotate the model and tap on a highlighted muscle group to learn more.',
                    guide: 'Breathe naturally and explore your body\'s anatomy.',
                };
        }
    };

    const info = getMuscleInfo(selectedMuscle);

    return (
        <Container>
            <CanvasContainer>
                <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                    <ambientLight intensity={0.8} />
                    <pointLight position={[10, 10, 10]} />

                    <Suspense fallback={null}>
                        <DummyYogaPose
                            onSelectMuscle={handleSelectMuscle}
                            selectedMuscle={selectedMuscle}
                        />
                    </Suspense>

                    <OrbitControls
                        enablePan={false}
                        minPolarAngle={Math.PI / 4}
                        maxPolarAngle={Math.PI / 1.5}
                    />
                </Canvas>
            </CanvasContainer>

            <InfoSheet>
                <MuscleTitle>{info.title}</MuscleTitle>
                <MuscleDescription>{info.desc}</MuscleDescription>

                <View style={{ marginTop: 'auto' }}>
                    <GuideLabel>Mindful Guide</GuideLabel>
                    <MindfulText>{info.guide}</MindfulText>
                </View>
            </InfoSheet>
        </Container>
    );
};

export default MindfulMuscleGuide;
