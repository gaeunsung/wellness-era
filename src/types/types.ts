export interface Pose {
    id: string;
    names: {
        kr: string;
        en: string;
        san: string;
    };
    imageUrl: string; // 2D 이미지 경로 (로컬 자산 사용 예정)
    targetMuscles: string[]; // 주요 타겟 근육
    prerequisitePoses: string[]; // 선행 수련 포즈 이름 목록
    mindfulGuide: string; // 마인드풀니스 가이드 문구
}

export interface SequenceStep {
    id: string; // Unique ID for this step in the sequence
    poseId: string;
    duration: number; // Seconds to hold
    notes?: string; // Constructor's notes
}

export interface Sequence {
    id: string;
    title: string;
    description: string;
    steps: SequenceStep[];
    totalDuration: number;
    createdBy: string;
    createdAt: number;
}
