# Tracky Sprite Assets

This directory contains placeholder sprite assets for the Tracky RPG app. In a production environment, these would be replaced with professional 2D animated sprites.

## Current Implementation

The app currently uses emoji and CSS gradients as placeholder sprites for development purposes. The `TrackyDisplay` component renders different emoji based on the Tracky's stage and emotion.

## Required Sprite Assets

For a complete implementation, the following sprite sheets would be needed:

### Egg Stage
- **Fresh Egg**: 1 frame - clean, unmarked egg
- **Cracking Egg**: 3-5 frames - showing progressive cracks as hatching approaches
- **Hatching Animation**: 8-12 frames - full hatching sequence with baby emerging

### Baby Stage (All Evolution Paths)
- **Idle Animation**: 8 frames - gentle breathing/idle movement
- **Happy Animation**: 8 frames - excited, bouncing movement
- **Sad Animation**: 8 frames - drooping, slow movements
- **Sleeping Animation**: 8 frames - peaceful sleeping with gentle movements

### Adult Stage (4 Evolution Paths)

#### Athletic Evolution
- **Idle**: 8 frames - confident, athletic stance
- **Happy**: 8 frames - energetic, victory poses
- **Sad**: 8 frames - slumped, defeated posture
- **Sleeping**: 8 frames - relaxed, strong sleeping pose

#### Scholar Evolution
- **Idle**: 8 frames - thoughtful, book-reading pose
- **Happy**: 8 frames - excited learning, holding books
- **Sad**: 8 frames - frustrated, confused expression
- **Sleeping**: 8 frames - peaceful study break

#### Social Butterfly Evolution
- **Idle**: 8 frames - friendly, waving gestures
- **Happy**: 8 frames - excited socializing, partying
- **Sad**: 8 frames - lonely, isolated appearance
- **Sleeping**: 8 frames - content, surrounded by friends

#### Balanced Evolution
- **Idle**: 8 frames - well-rounded, balanced posture
- **Happy**: 8 frames - generally pleased, moderate excitement
- **Sad**: 8 frames - balanced sadness, not extreme
- **Sleeping**: 8 frames - peaceful, harmonious rest

## Sprite Specifications

### Technical Requirements
- **Format**: PNG with transparency
- **Dimensions**: 128x128 pixels per frame
- **Color Depth**: 32-bit RGBA
- **Animation Speed**: 12 FPS (8 frames = ~0.67 seconds per cycle)
- **Sprite Sheet Layout**: Horizontal strips, 8 frames per row

### Art Style Guidelines
- **Style**: Cute, tamagotchi-inspired 2D art
- **Color Palette**: Bright, friendly colors that match each evolution path
- **Animation Style**: Smooth, bouncy animations with personality
- **Consistency**: Maintain consistent character proportions across all stages

## Implementation Notes

The current placeholder system in `TrackyDisplay.tsx` uses:
- Emoji characters (🥚, 👶, 💪, 🎓, 🦋, 🧑)
- CSS gradients for background colors
- CSS animations for movement effects
- Conditional rendering based on stage and emotion

To implement real sprites:
1. Replace the emoji rendering with sprite sheet animation
2. Use a sprite animation library or custom CSS animations
3. Implement proper frame timing and looping
4. Add special effects for state transitions (hatching, evolution)

## File Structure (When Implemented)
```
src/assets/sprites/
├── egg/
│   ├── fresh.png
│   ├── cracking.png
│   └── hatching.png
├── baby/
│   ├── idle.png
│   ├── happy.png
│   ├── sad.png
│   └── sleeping.png
├── adult/
│   ├── athletic/
│   │   ├── idle.png
│   │   ├── happy.png
│   │   ├── sad.png
│   │   └── sleeping.png
│   ├── scholar/
│   ├── social-butterfly/
│   └── balanced/
└── effects/
    ├── confetti.png
    ├── sparkles.png
    └── evolution-glow.png
```

## Future Enhancements
- Particle effects for task completion
- Special animations for evolution moments
- Seasonal or holiday-themed sprite variants
- Accessory system for customization
- Dynamic lighting effects

