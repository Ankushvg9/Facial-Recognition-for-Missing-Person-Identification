import streamlit as st
import requests
from streamlit_lottie import st_lottie
import cv2
from simple_facerec import SimpleFacerec
from apicall import add_in_base
from imagesapi import getimages
import time

# Get images from backend database to local 'images/' folder
getimages()

# Load lottie animation
def load_lottieurl(url: str):
    r = requests.get(url)
    if r.status_code != 200:
        return None
    return r.json()

# Hide Streamlit elements
hide_st_style = """
    <style>
    #MainMenu {visibility: hidden;}
    footer {visibility: hidden;}
    header {visibility: hidden;}
    </style>
"""
st.markdown(hide_st_style, unsafe_allow_html=True)

# Sidebar UI
st.sidebar.title('Face Recognition App to Find Missing People')
st.sidebar.subheader('App Controls')

# App Mode Selection
app_mode = st.sidebar.selectbox('Choose App Mode', ['Detection Mode', 'Further Process'])

# ====================================================
# ============= FURTHER PROCESS PAGE =================
# ====================================================
if app_mode == 'Further Process':
    st.markdown("<h1 style='font-family:sans-serif; color:#282c34; font-size: 50px;font-weight:700'>Further Process</h1>", unsafe_allow_html=True)
    st.markdown('After webcam detection, missing person info is saved with location.')
    st.image("assets/navbarscreenshot.PNG")

# ====================================================
# ============= DETECTION MODE =======================
# ====================================================
else:
    st.markdown("<h1 style='font-family:sans-serif; color:#282c34; font-size: 50px;text-align:center;font-weight:700'>Face Recognition App</h1>", unsafe_allow_html=True)

    # Button state handling
    if "camera_running" not in st.session_state:
        st.session_state.camera_running = False

    # Start webcam
    if st.sidebar.button("Start Webcam"):
        st.session_state.camera_running = True

    # Stop webcam
    if st.sidebar.button("Stop Webcam"):
        st.session_state.camera_running = False

    # Show animation if not started
    if not st.session_state.camera_running:
        lottie_url = "https://assets10.lottiefiles.com/packages/lf20_2szpas4y.json"
        st_lottie(load_lottieurl(lottie_url), key="face-lottie")

    # Webcam display logic
    if st.session_state.camera_running:
        FRAME_WINDOW = st.image([])

        sfr = SimpleFacerec()
        sfr.load_encoding_images("images/")

        cap = cv2.VideoCapture(1, cv2.CAP_DSHOW)  # Use CAP_DSHOW for better compatibility

        namesset = set()

        stop_time = time.time() + 60  # Run camera for 60 seconds
        while time.time() < stop_time:
            ret, frame = cap.read()
            if not ret:
                st.warning("⚠️ Unable to read from camera. Please check permissions.")
                break

            # Detect faces
            face_locations, face_names = sfr.detect_known_faces(frame)
            for face_loc, name in zip(face_locations, face_names):
                y1, x2, y2, x1 = face_loc
                if name != "Unknown" and name not in namesset:
                    namesset.add(name)
                    add_in_base(name)

                cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
                cv2.putText(frame, name, (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)

            # Convert to RGB and display in Streamlit
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            FRAME_WINDOW.image(rgb_frame)

        cap.release()
        cv2.destroyAllWindows()
        st.success("✅ Webcam session ended.")
