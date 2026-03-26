import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { defaultProfile, type Profile } from "./profile";

type ProfileState = {
  data: Profile;
  status: string | null;
};

const initialState: ProfileState = {
  data: defaultProfile,
  status: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfile(state, action: PayloadAction<Profile>) {
      state.data = action.payload;
    },
    updateField(state, action: PayloadAction<{ key: keyof Profile; value: string }>) {
      state.data[action.payload.key] = action.payload.value;
    },
    setStatus(state, action: PayloadAction<string | null>) {
      state.status = action.payload;
    },
  },
});

export const { setProfile, updateField, setStatus } = profileSlice.actions;

export const store = configureStore({
  reducer: {
    profile: profileSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
