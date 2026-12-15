import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../../../../apiConfig';
import { FaFilePdf, FaCamera, FaSignature } from "react-icons/fa";

function Application() {
    const [currentStep, setCurrentStep] = useState(1);
    const [isPresentAddressDifferent, setIsPresentAddressDifferent] = useState(false);

    //personal information
    const [fullName, setFullName] = useState('');
    const [fullNameError, setFullNameError] = useState('');
    const [dob, setDob] = useState('');
    const [dobError, setDobError] = useState('');
    const [gender, setGender] = useState('');
    const [genderError, setGenderError] = useState('');
    const [fatherGuardianName, setFatherGuardianName] = useState('');
    const [fatherGuardianError, setFatherGuardianError] = useState('');
    const [motherName, setMotherName] = useState('');
    const [motherNameError, setMotherNameError] = useState('');
    const [spouseName, setSpouseName] = useState('');
    const [category, setCategory] = useState('');
    const [categoryError, setCategoryError] = useState('');
    const [caste, setCaste] = useState("");
    const [casteError, setCasteError] = useState("");
    const [otherCaste, setOtherCaste] = useState("");
    const [otherCasteError, setOtherCasteError] = useState("");
    const [nationality, setNationality] = useState('Indian');
    const [nationalityError, setNationalityError] = useState('');
    const [religion, setReligion] = useState('');
    const [religionError, setReligionError] = useState('');
    const [otherReligion, setOtherReligion] = useState('');
    const [otherReligionError, setOtherReligionError] = useState('');
    const [employmentExchangeNumber, setEmploymentExchangeNumber] = useState('');
    const [employmentExchangeError, setEmploymentExchangeError] = useState('');
    const [divyang, setDivyang] = useState('');
    const [divyangError, setDivyangError] = useState('');
    const [percentageOfDisability, setPercentageOfDisability] = useState('');
    const [divyangType, setDivyangType] = useState('');
    const [percentageError, setPercentageError] = useState('');
    const [divyangTypeError, setDivyangTypeError] = useState('');
    const [divyangIdCardNo, setDivyangIdCardNo] = useState('');
    const [divyangIdCardNoError, setDivyangIdCardNoError] = useState('');
    const [divyangIssuingDistrict, setDivyangIssuingDistrict] = useState('');
    const [divyangIssuingDistrictError, setDivyangIssuingDistrictError] = useState('');
    const [exServiceman, setExServiceman] = useState('');
    const [exServicemanError, setExServicemanError] = useState('');
    const [exServicemanIdCardNo, setExServicemanIdCardNo] = useState('');
    const [exServicemanIssuingDistrict, setExServicemanIssuingDistrict] = useState('');
    const [exServicemanIdCardNoError, setExServicemanIdCardNoError] = useState('');
    const [exServicemanIssuingDistrictError, setExServicemanIssuingDistrictError] = useState('');
    //Martyr's Family Information
    const [martyrFamily, setMartyrFamily] = useState('');
    const [martyrFamilyError, setMartyrFamilyError] = useState('');
    const [martyrFamilyFile, setMartyrFamilyFile] = useState(null);
    const [martyrFamilyFileError, setMartyrFamilyFileError] = useState('');
    const [martyrFamilyPdf, setMartyrFamilyPdf] = useState('');
    //address info
    const [permanentAddress1, setPermanentAddress1] = useState('');
    const [permanentAddress1Error, setPermanentAddress1Error] = useState('');
    const [permanentAddress2, setPermanentAddress2] = useState('');
    const [permanentAddress2Error, setPermanentAddress2Error] = useState('');
    const [permanentAddress3, setPermanentAddress3] = useState('');
    const [permanentAddress3Error, setPermanentAddress3Error] = useState('');
    const [permanentCity, setPermanentCity] = useState('');
    const [permanentCityError, setPermanentCityError] = useState('');
    const [permanentPoliceStation, setPermanentPoliceStation] = useState('');
    const [permanentPoliceStationError, setPermanentPoliceStationError] = useState('');
    const [permanentPin, setPermanentPin] = useState('');
    const [permanentPinError, setPermanentPinError] = useState('');
    const [permanentDistrict, setPermanentDistrict] = useState('');
    const [permanentDistrictError, setPermanentDistrictError] = useState('');
    const [presentAddress1, setPresentAddress1] = useState('');
    const [presentAddress1Error, setPresentAddress1Error] = useState('');
    const [presentAddress2, setPresentAddress2] = useState('');
    const [presentAddress2Error, setPresentAddress2Error] = useState('');
    const [presentAddress3, setPresentAddress3] = useState('');
    const [presentAddress3Error, setPresentAddress3Error] = useState('');
    const [presentCity, setPresentCity] = useState('');
    const [presentCityError, setPresentCityError] = useState('');
    const [presentPoliceStation, setPresentPoliceStation] = useState('');
    const [presentPoliceStationError, setPresentPoliceStationError] = useState('');
    const [presentDistrict, setPresentDistrict] = useState('');
    const [presentDistrictError, setPresentDistrictError] = useState('');

    //contact info
    const [mobileNumber, setMobileNumber] = useState('');
    const [mobileNumberError, setMobileNumberError] = useState('');
    const [presentPin, setPresentPin] = useState('');
    const [presentPinError, setPresentPinError] = useState('');
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');



    const steps = [
        { number: 1, title: 'Personal Information', subtitle: 'Candidate details' },
        { number: 2, title: 'Post & Education Qualification', subtitle: 'Exam details' },
        { number: 3, title: 'Upload & Declaration', subtitle: 'Final submission' }
    ];

    const [showAlert, setShowAlert] = useState(false);
    const [alertType, setAlertType] = useState('');
    const [alertMessage, setAlertMessage] = useState('');
    const showCustomAlert = (type, message) => {
        setAlertType(type);
        setAlertMessage(message);
        setShowAlert(true);
    };
	
	const [isMarried, setIsMarried] = useState("");
	const [hasChildren, setHasChildren] = useState("");

	const [childrenDetails, setChildrenDetails] = useState([
	    {
	        childName: "",
	        childDob: "",
	        childGender: ""
	    }
	]);
	
	const [isMarriedError, setIsMarriedError] = useState("");
	const [hasChildrenError, setHasChildrenError] = useState("");
	const [childrenDetailsError, setChildrenDetailsError] = useState([]);
    useEffect(() => {
        if (showAlert) {
            const timer = setTimeout(() => {
                setShowAlert(false);
                setAlertMessage('');
                setAlertType('');
            }, 2500);

            return () => clearTimeout(timer);
        }
    }, [showAlert]);

    useEffect(() => {
        fetchRegistrationInfo();
        fetchWebmasterInfo();
    }, []);

    const fetchRegistrationInfo = async () => {

        try {

            const token = sessionStorage.getItem("token");

            const response = await fetch(
                `${API_BASE_URL}/api/application/get-registration-info`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (result.success) {

                console.log("Registration Information:", result.data);
                setFullName(result.data.name || '');
                if (result.data.dob) {
                    const parts = result.data.dob.split('-');
                    setDob(`${parts[2]}-${parts[1]}-${parts[0]}`);
                }
                setGender(
                    result.data.gender
                        ? result.data.gender.charAt(0).toUpperCase() +
                        result.data.gender.slice(1).toLowerCase()
                        : ''
                );
                setMobileNumber(result.data.mobileno || '');


            } else {

                console.log(result.message);

            }

        } catch (error) {

            console.error("Error fetching registration information:", error);

        }
    };

    const fetchWebmasterInfo = async () => {
        try {
            const token = sessionStorage.getItem("token");

            const response = await fetch(
                `${API_BASE_URL}/api/application/get-webmaster-info`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (result.success) {
                const data = result.data;

                setFullName(data.fullName || '');

                if (data.dob) {
                    const parts = data.dob.split('-');
                    setDob(`${parts[2]}-${parts[1]}-${parts[0]}`);
                }

                setGender(
                    data.gender
                        ? data.gender.charAt(0).toUpperCase() +
                        data.gender.slice(1).toLowerCase()
                        : ''
                );

                setFatherGuardianName(data.fatherGuardianName || '');
                setMotherName(data.motherName || '');
                setSpouseName(data.spouseName || '');

                setCategory(data.category || '');
                setCaste(data.obcmobcsubcategory || '');
                setOtherCaste(data.obcmobcsubcategory_othercaste || '');
                setNationality(data.nationality || '');
                setReligion(data.religion || '');
                setOtherReligion(data.otherReligion || '');

                setPermanentAddress1(data.permanentAddress1 || '');
                setPermanentAddress2(data.permanentAddress2 || '');
                setPermanentAddress3(data.permanentAddress3 || '');
                setPermanentCity(data.permanentCity || '');
                setPermanentPoliceStation(data.permanentPoliceStation || '');
                setPermanentPin(data.permanentPin || '');
                setPermanentDistrict(data.permanentDistrict || '');

                setPresentAddress1(data.presentAddress1 || '');
                setPresentAddress2(data.presentAddress2 || '');
                setPresentAddress3(data.presentAddress3 || '');
                setPresentCity(data.presentCity || '');
                setPresentPoliceStation(data.presentPoliceStation || '');
                setPresentPin(data.presentPin || '');
                setPresentDistrict(data.presentDistrict || '');
				setIsPresentAddressDifferent(
				    data.isPresentAddressDifferent === true ||
				    data.isPresentAddressDifferent === "true"
				);
                setMobileNumber(data.mobileNumber || '');
                setEmail(data.email || '');

                setMartyrFamily(data.martyrFamily || '');
                setMartyrFamilyPdf(data.martyrFamilyPdf || '');

                setDivyang(data.divyang || '');
                setPercentageOfDisability(data.divyang_percentage || '');
                setDivyangType(data.divyang_type || '');
				setDivyangIdCardNo(data.divyang_id_card_no || '');
				setDivyangIssuingDistrict(data.divyang_issuing_district || '');
                setEmploymentExchangeNumber(data.employmentExchangeNumber || '');
                setExServiceman(data.exServiceman || '');
                setExServicemanIdCardNo(data.exServicemanIdCardNo || '');
                setExServicemanIssuingDistrict(data.exServicemanIssuingDistrict || '');
				setIsMarried(data.isMarried || '');
				setHasChildren(data.hasChildren || '');
				let childData = data.childrenDetails;

				try {
				    if (typeof childData === "string") {
				        childData = JSON.parse(childData);
				    }

				    // Handle double-encoded JSON
				    if (typeof childData === "string") {
				        childData = JSON.parse(childData);
				    }

				    setChildrenDetails(
				        Array.isArray(childData) && childData.length > 0
				            ? childData
				            : [{ childName: "", childDob: "", childGender: "" }]
				    );

				} catch (error) {
				    console.log("Children Details Parsing Error:", error);
				    setChildrenDetails([
				        { childName: "", childDob: "", childGender: "" }
				    ]);
				}
                console.log("Webmaster information loaded successfully:", data);

            } else {
                console.log("Webmaster Info:", result.message);
            }

        } catch (error) {
            console.error("Error fetching webmaster information:", error);
        }
    };

    const handleViewMartyrPdf = () => {
        if (!martyrFamilyPdf) {
            return;
        }

        const base64 = martyrFamilyPdf.split(',')[1];
        const byteCharacters = atob(base64);
        const byteNumbers = new Array(byteCharacters.length);

        for (let i = 0;i < byteCharacters.length;i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);

        const blob = new Blob([byteArray], {
            type: 'application/pdf'
        });

        const pdfUrl = URL.createObjectURL(blob);

        window.open(pdfUrl, '_blank');
    };

    const [showStep1Errors, setShowStep1Errors] = useState(false);
    const step1ErrorList = [
        { field: "Applicant Full Name", message: fullNameError },
        { field: "Date of Birth", message: dobError },
        { field: "Gender", message: genderError },
        { field: "Father / Guardian Name", message: fatherGuardianError },
        { field: "Mother Name", message: motherNameError },
        { field: "Category", message: categoryError },
        { field: "Caste", message: casteError },
        { field: "Other Caste", message: otherCasteError },
        { field: "Nationality", message: nationalityError },
        { field: "Employment Exchange Number", message: employmentExchangeError },
        { field: "Religion", message: religionError },
        { field: "Other Religion", message: otherReligionError },
        { field: "Permanent Address 1", message: permanentAddress1Error },
        { field: "Permanent Address 2", message: permanentAddress2Error },
        { field: "Permanent Address 3", message: permanentAddress3Error },
        { field: "Permanent City", message: permanentCityError },
        { field: "Permanent Police Station", message: permanentPoliceStationError },
        { field: "Permanent PIN", message: permanentPinError },
        { field: "Permanent District", message: permanentDistrictError },
        { field: "Present Address 1", message: presentAddress1Error },
        { field: "Present Address 2", message: presentAddress2Error },
        { field: "Present Address 3", message: presentAddress3Error },
        { field: "Present City", message: presentCityError },
        { field: "Present Police Station", message: presentPoliceStationError },
        { field: "Present PIN", message: presentPinError },
        { field: "Present District", message: presentDistrictError },
        { field: "Martyr Family", message: martyrFamilyError },
        { field: "Martyr Supporting PDF", message: martyrFamilyFileError },
        { field: "Divyang", message: divyangError },
        { field: "Percentage of Disability", message: percentageError },
        { field: "Divyang Type", message: divyangTypeError },
		{ field: "Divyang ID Card No.", message: divyangIdCardNoError },
		{ field: "Divyang ID Card Issuing District", message: divyangIssuingDistrictError },
        { field: "Ex-Serviceman", message: exServicemanError },
        { field: "Ex-Serviceman ID Card", message: exServicemanIdCardNoError },
        { field: "Ex-Serviceman Issuing District", message: exServicemanIssuingDistrictError },
        { field: "Mobile Number", message: mobileNumberError },
		{ field: "Marital Status", message: isMarriedError },
		{ field: "Do you have Children?", message: hasChildrenError },
		{ field: "Children Details", message: "Please enter valid child details" },
        { field: "Email ID", message: emailError }
    ].filter(error => error.message);


    const [qualErrors, setQualErrors] = useState({});


    const validateRequiredQualifications = () => {
        let errors = {};
        let isValid = true;

        const requiredQualifications = [
            { id: "hslc", label: "HSLC" },
            { id: "hsslc", label: "HSSLC" }
        ];

        if (
            postAnswers.A === "yes" ||
            postAnswers.B === "yes" ||
            postAnswers.C === "yes" ||
            postAnswers.D === "yes"
        ) {
            requiredQualifications.push({
                id: "grad",
                label: "Graduate Degree"
            });
        }

        if (
            postAnswers.B === "yes" ||
            postAnswers.C === "yes" ||
            postAnswers.D === "yes"
        ) {
            requiredQualifications.push({
                id: "dipcs",
                label: "Diploma"
            });
        }

        requiredQualifications.forEach(item => {
            const d = qualData[item.id];
            const row = QUAL_ROWS.find(r => r.id === item.id);

            errors[item.id] = {};

            if (
                row &&
                row.stream.type !== "none" &&
                (!d || !d.stream || !d.stream.trim())
            ) {
                errors[item.id].stream = "Please select stream / qualification.";
                isValid = false;
            }

            if (!d || !d.marks) {
                errors[item.id].marks = "Please enter marks obtained.";
                isValid = false;
            }

            if (!d || !d.total) {
                errors[item.id].total = "Please enter total marks.";
                isValid = false;
            }

            if (d && d.marks && d.total &&
                Number(d.marks) > Number(d.total)) {
                errors[item.id].marks = "Marks cannot exceed total marks.";
                isValid = false;
            }

            if (!d || !d.year || !/^\d{4}$/.test(d.year)) {
                errors[item.id].year = "Please enter a valid passing year.";
                isValid = false;
            }

            if (!d) {
                errors[item.id].roll = "Please enter Roll No.";
                isValid = false;

            } else if (d.rollFormat === "FORMAT-1") {

                if (!d.roll || !d.roll.trim() || !d.no || !d.no.trim()) {
                    errors[item.id].roll = "Please enter Roll and No.";
                    isValid = false;
                }

            } else if (d.rollFormat === "FORMAT-2") {

                if (!d.rollNumber || !d.rollNumber.trim()) {
                    errors[item.id].roll = "Please enter Roll No.";
                    isValid = false;
                }

            } else {
                errors[item.id].roll = "Please select Roll No. format.";
                isValid = false;
            }

            if (!d || !d.school || !d.school.trim()) {
                errors[item.id].school = "Please enter school / institute name.";
                isValid = false;
            }

            if (!d || !d.board || !d.board.trim()) {
                errors[item.id].board = "Please enter board / university name.";
                isValid = false;
            }
        });

        setQualErrors(errors);
        return isValid;
    };


    const handleNext = async () => {

        if (currentStep === 1) {

            let isValid = true;

            if (!fullName.trim()) {
                setFullNameError('Please enter Applicant Full Name.');
                isValid = false;
            } else {
                setFullNameError('');
            }

            if (!dob) {
                setDobError('Please select Date of Birth.');
                isValid = false;
            } else {
                setDobError('');
            }

            if (!gender) {
                setGenderError('Please select Gender.');
                isValid = false;
            } else {
                setGenderError('');
            }

            if (!fatherGuardianName.trim()) {
                setFatherGuardianError('Please enter Name of Father/ Guardian.');
                isValid = false;
            } else {
                setFatherGuardianError('');
            }

            if (!motherName.trim()) {
                setMotherNameError('Please enter Name of Mother of the Applicant.');
                isValid = false;
            } else {
                setMotherNameError('');
            }

            if (!category) {
                setCategoryError('Please select Category.');
                isValid = false;
            } else {
                setCategoryError('');
            }

            if (!nationality) {
                setNationalityError('Please select Nationality.');
                isValid = false;
            }

            if (!religion) {
                setReligionError('Please select Religion.');
                isValid = false;
            }


            if (religion === "OTHERS" && !otherReligion.trim()) {
                setOtherReligionError("Please specify other religion");
                isValid = false;
            }
			
			
			// Married validation
			if (!isMarried) {
			    setIsMarriedError("Please select marital status");
			    isValid = false;
			} else {
			    setIsMarriedError("");
			}

			// Children validation
			if (isMarried === "YES") {

			    if (!hasChildren) {
			        setHasChildrenError("Please select whether you have children");
			        isValid = false;
			    } else {
			        setHasChildrenError("");
			    }

			    if (hasChildren === "YES") {

			        const errors = childrenDetails.map((child) => ({
			            childName: !child.childName.trim()
			                ? "Please enter name of the child"
			                : "",

			            childDob: !child.childDob
			                ? "Please select DOB of the child"
			                : "",

			            childGender: !child.childGender
			                ? "Please select gender of the child"
			                : ""
			        }));

			        setChildrenDetailsError(errors);

			        if (errors.some(error =>
			            error.childName || error.childDob || error.childGender
			        )) {
			            isValid = false;
			        }

			    } else {
			        setChildrenDetailsError([]);
			    }

			} else {
			    setHasChildrenError("");
			    setChildrenDetailsError([]);
			}

            if (!employmentExchangeNumber.trim()) {
                setEmploymentExchangeError('Please enter Employment Exchange Registration Number.');
                isValid = false;
            }

            if (!divyang) {
                setDivyangError('Please select Yes or No for Divyang.');
                isValid = false;
            }
            if (divyang === "YES") {

                if (!percentageOfDisability) {
                    setPercentageError('Please enter percentage of disability');
                    isValid = false;
                } else if (
                    Number(percentageOfDisability) < 1 ||
                    Number(percentageOfDisability) > 100
                ) {
                    setPercentageError('Percentage must be between 1 and 100');
                    isValid = false;
                }

                if (!divyangType) {
                    setDivyangTypeError('Please select Divyang Type');
                    isValid = false;
                }

                if (!divyangIdCardNo.trim()) {
                    setDivyangIdCardNoError('Please enter Divyang ID Card Number');
                    isValid = false;
                }

                if (!divyangIssuingDistrict.trim()) {
                    setDivyangIssuingDistrictError('Please enter Divyang ID Card Issuing District');
                    isValid = false;
                }
            }

            if (!exServiceman) {
                setExServicemanError('Please select Ex-Serviceman status.');
                isValid = false;
            }

            if (!exServiceman) {
                setExServicemanError("Please select Ex-Serviceman");
                isValid = false;
            }

            if (exServiceman === "YES") {

                if (!exServicemanIdCardNo.trim()) {
                    setExServicemanIdCardNoError("Please enter Ex-Serviceman ID Card Number");
                    isValid = false;
                }

                if (!exServicemanIssuingDistrict.trim()) {
                    setExServicemanIssuingDistrictError("Please enter ID Card issuing District");
                    isValid = false;
                }
            }

            if (!martyrFamily) {
                setMartyrFamilyError('Please select YES or NO.');
                isValid = false;
            }
            if (martyrFamily === 'YES' && !martyrFamilyFile && !martyrFamilyPdf) {
                setMartyrFamilyFileError('Please upload the supporting PDF document.');
                return;
            }
            if (!permanentAddress1.trim()) {
                setPermanentAddress1Error('Please enter Permanent Address 1.');
                isValid = false;
            }

            if (!permanentAddress2.trim()) {
                setPermanentAddress2Error('Please enter Permanent Address 2.');
                isValid = false;
            }

            if (!permanentAddress3.trim()) {
                setPermanentAddress3Error('Please enter Permanent Address 3.');
                isValid = false;
            }

            if (!permanentCity.trim()) {
                setPermanentCityError('Please enter City / Village.');
                isValid = false;
            }

            if (!permanentPoliceStation.trim()) {
                setPermanentPoliceStationError('Please enter Police Station.');
                isValid = false;
            }

            if (!/^[0-9]{6}$/.test(permanentPin)) {
                setPermanentPinError('Please enter a valid 6-digit PIN.');
                isValid = false;
            }

            if (!permanentDistrict) {
                setPermanentDistrictError('Please select District.');
                isValid = false;
            }

            if (isPresentAddressDifferent) {

                if (!presentAddress2.trim()) {
                    setPresentAddress2Error('Please enter Present Address 2.');
                    isValid = false;
                }

                if (!presentAddress3.trim()) {
                    setPresentAddress3Error('Please enter Present Address 3.');
                    isValid = false;
                }

                if (!presentCity.trim()) {
                    setPresentCityError('Please enter Present City / Village.');
                    isValid = false;
                }

                if (!presentPoliceStation.trim()) {
                    setPresentPoliceStationError('Please enter Present Police Station.');
                    isValid = false;
                }

                if (!/^[0-9]{6}$/.test(presentPin)) {
                    setPresentPinError('Please enter a valid 6-digit PIN.');
                    isValid = false;
                }

                if (!presentDistrict.trim()) {
                    setPresentDistrictError('Please select Present District.');
                    isValid = false;
                }

            }

            if (!/^[6-9][0-9]{9}$/.test(mobileNumber)) {
                setMobileNumberError('Please enter a valid 10-digit mobile number.');
                isValid = false;
            }
            if (!email.trim()) {
                setEmailError('Please enter Email Id.');
                isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                setEmailError('Please enter a valid Email Id.');
                isValid = false;
            }
            if (!isValid) {
                setShowStep1Errors(true);
                return;
            }
            setShowStep1Errors(false);
            const token = sessionStorage.getItem("token");

            if (!token) {
                showCustomAlert('error', 'Session expired. Please login again.');
                return;
            }

            console.log("called submit api");
            /*if (!isPresentAddressDifferent) {
                setPresentAddress1(permanentAddress1);
                setPresentAddress2(permanentAddress2);
                setPresentAddress3(permanentAddress3);
                setPresentCity(permanentCity);
                setPresentPoliceStation(permanentPoliceStation);
                setPresentPin(permanentPin);
                setPresentDistrict(permanentDistrict);
            }*/
            const applicationData = {
                fullName: fullName,
                dob: dob,
                gender: gender,
                fatherGuardianName: fatherGuardianName,
                motherName: motherName,
                spouseName: spouseName,
				isMarried: isMarried,
				hasChildren: isMarried === "YES" ? hasChildren : "",
				childrenDetails: isMarried === "YES" && hasChildren === "YES"
				    ? childrenDetails
				    : [],
                category: category,
                caste: category === "OBC/MOBC" ? caste : "",
                otherCaste: category === "OBC/MOBC" && caste === "OTHERS"
                    ? otherCaste
                    : "",
                nationality: nationality,
                religion: religion,
                otherReligion: religion === "OTHERS"
                    ? otherReligion
                    : "",
                employmentExchangeNumber: employmentExchangeNumber,
                divyang: divyang,
                percentageOfDisability: divyang === "YES" ? percentageOfDisability : "",
                divyangType: divyang === "YES" ? divyangType : "",
				divyangIdCardNo: divyang === "YES" ? divyangIdCardNo : "",
				divyangIssuingDistrict: divyang === "YES" ? divyangIssuingDistrict : "",
                exServiceman: exServiceman,
                exServicemanIdCardNo: exServiceman === "YES"
                    ? exServicemanIdCardNo
                    : "",
                exServicemanIssuingDistrict: exServiceman === "YES"
                    ? exServicemanIssuingDistrict
                    : "",
                martyrFamily: martyrFamily,

                isPresentAddressDifferent: isPresentAddressDifferent,

                permanentAddress1: permanentAddress1,
                permanentAddress2: permanentAddress2,
                permanentAddress3: permanentAddress3,
                permanentCity: permanentCity,
                permanentPoliceStation: permanentPoliceStation,
                permanentPin: permanentPin,
                permanentDistrict: permanentDistrict,

                presentAddress1: presentAddress1,
                presentAddress2: presentAddress2,
                presentAddress3: presentAddress3,
                presentCity: presentCity,
                presentPoliceStation: presentPoliceStation,
                presentPin: presentPin,
                presentDistrict: presentDistrict,

                mobileNumber: mobileNumber,
                email: email
            };

            try {
                const formData = new FormData();

                // Existing application data
				Object.keys(applicationData).forEach((key) => {

				    if (key === "childrenDetails") {

				        formData.append(
				            key,
				            JSON.stringify(applicationData[key] ?? [])
				        );

				    } else {

				        formData.append(key, applicationData[key] ?? '');

				    }

				});

                // PDF file
                if (martyrFamily === 'YES' && martyrFamilyFile) {
                    formData.append('martyrFamilyFile', martyrFamilyFile);
                }
                const response = await fetch(
                    `${API_BASE_URL}/api/application/save-personal-info`,
                    {
                        method: "POST",
                        headers: {
                            "Authorization": `Bearer ${token}`
                        },
                        credentials: "include",
                        body: formData
                    }
                );

                const data = await response.json();

                if (response.ok && data.success) {
                    showCustomAlert(
                        'success',
                        data.message || 'Personal information saved successfully!'
                    );

                    setTimeout(() => {
                        setCurrentStep(currentStep + 1);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 1000);

                } else {
                    showCustomAlert('error', data.message || 'Unable to save personal information.');
                }



            } catch (error) {
                console.error('Error:', error);
                showCustomAlert('error', 'Unable to connect to server. Please try again.');
            }
            return;
        }


        if (currentStep < 3) {

            if (currentStep === 2) {

                console.log("Post Category Answers:", postAnswers);
                console.log("Qualification Details:", qualData);

                if (!validateRequiredQualifications()) {
                    return;
                }

                const saved = await saveQualificationDetails();

                if (!saved) {
                    return;
                }

                console.log("Qualification details saved. Calling fetchPhotoSignature...");

                await fetchPhotoSignature();
            }

            setCurrentStep(currentStep + 1);

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

    };


    const saveQualificationDetails = async () => {
        try {
            const token = sessionStorage.getItem("token");

            const updatedQualData = {};

            Object.keys(qualData).forEach((key) => {
                updatedQualData[key] = {
                    ...qualData[key],
                    per: calcPercent(
                        qualData[key].marks,
                        qualData[key].total
                    )
                };
            });

            const response = await fetch(
                `${API_BASE_URL}/api/application/save-qualification-details`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        postAnswers: postAnswers,
                        qualData: updatedQualData
                    })
                }
            );

            const data = await response.json();
            console.log("Backend Response:", data);

            if (response.ok && data.success) {
                return true;
            }

            alert(
                data.message || "Unable to save qualification details.",
                "error"
            );

            return false;

        } catch (error) {
            console.error("Save Qualification Error:", error);
            alert("Something went wrong while saving qualification details.", "error");
            return false;
        }
    };


    const fetchQualificationDetails = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/application/get-qualification-details`, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${sessionStorage.getItem("token")}`
                }
            });

            const data = await response.json();

            console.log("Qualification Details Response:", data);

            if (response.ok && data.success) {
                setPostAnswers(
                    data.postAnswers || Object.fromEntries(
                        "ABCDEFG".split("").map((k) => [k, "NO"])
                    )
                );
                setQualData(data.qualData);
                console.log("Qualification Data Set Successfully:", data.qualData);
            } else {
                console.log("Qualification Details:", data.message);
            }

        } catch (error) {
            console.error("Error fetching qualification details:", error);
        }
    };

    useEffect(() => {
        fetchQualificationDetails();
    }, []);


    const handleBack = () => {
        if (currentStep > 1) {
            if (currentStep === 2) {
                fetchWebmasterInfo();
            }

            if (currentStep === 2) {
                fetchQualificationDetails();
            }

            if (currentStep === 3) {
                fetchPhotoSignature();
            }

            setCurrentStep(currentStep - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    useEffect(() => {

        const elements = document.querySelectorAll(
            '.application-container .reg-step__head, .application-container .reg-panel'
        );

        const observers = [];

        elements.forEach((element) => {

            const isPanel = element.classList.contains('reg-panel');

            const animationClass = isPanel
                ? 'reg-panel-animate'
                : 'reg-step-head-animate';

            // Initial animation
            element.classList.remove(animationClass);
            void element.offsetWidth;
            element.classList.add(animationClass);

            let firstCheck = true;
            let hasLeft = false;

            const observer = new IntersectionObserver(([entry]) => {

                if (firstCheck) {
                    firstCheck = false;
                    hasLeft = !entry.isIntersecting;
                    return;
                }

                if (!entry.isIntersecting) {
                    hasLeft = true;
                } else if (hasLeft) {

                    // Replay animation on scroll
                    element.classList.remove(animationClass);
                    void element.offsetWidth;
                    element.classList.add(animationClass);

                    hasLeft = false;
                }

            }, {
                threshold: 0.1
            });

            observer.observe(element);
            observers.push(observer);

        });

        return () => {
            observers.forEach(observer => observer.disconnect());
        };

    }, [currentStep]);



    const [photoFile, setPhotoFile] = useState(null);
    const [signatureFile, setSignatureFile] = useState(null);

    const [photoPreview, setPhotoPreview] = useState('');
    const [signaturePreview, setSignaturePreview] = useState('');

    const [photoError, setPhotoError] = useState('');
    const [signatureError, setSignatureError] = useState('');

    const [photoVerifying, setPhotoVerifying] = useState(false);
    const [photoVerifyMessage, setPhotoVerifyMessage] = useState('');
    const [photoVerified, setPhotoVerified] = useState(false);

    const [photoSignatureUploading, setPhotoSignatureUploading] = useState(false);
    const [photoSignatureMessage, setPhotoSignatureMessage] = useState('');
    const [photoSignatureSuccess, setPhotoSignatureSuccess] = useState(false);

    const [photoBase64, setPhotoBase64] = useState('');
    const [signatureBase64, setSignatureBase64] = useState('');
    const [photoSignatureLoading, setPhotoSignatureLoading] = useState(false);

    const handleDocumentUpload = (file, type) => {

        const isPhoto = type === 'photo';

        const setFile = isPhoto ? setPhotoFile : setSignatureFile;
        const setPreview = isPhoto ? setPhotoPreview : setSignaturePreview;
        const setError = isPhoto ? setPhotoError : setSignatureError;

        if (!file) return;

        // Allow only JPG, JPEG and PNG
        const allowedTypes = ['image/jpeg', 'image/png'];

        if (!allowedTypes.includes(file.type)) {
            setError('Please upload an image in JPG, JPEG or PNG format.');
            return;
        }

        // Maximum file size: 100 KB
        const maxSize = 100 * 1024;

        if (file.size > maxSize) {
            setError('File size must not exceed 100 KB.');
            return;
        }

        const previewUrl = URL.createObjectURL(file);
        const image = new Image();

        image.onload = () => {

            setFile(file);
            setPreview(previewUrl);
            setError('');

            if (isPhoto) {
                setPhotoVerified(false);
                setPhotoVerifyMessage('');
            }

        };

        image.onerror = () => {

            URL.revokeObjectURL(previewUrl);
            setError('Unable to read this image. Please select another file.');

        };

        image.src = previewUrl;
    };


    const removeDocument = (type) => {

        if (type === 'photo') {

            if (photoPreview) {
                URL.revokeObjectURL(photoPreview);
            }

            setPhotoFile(null);
            setPhotoBase64('');
            setPhotoPreview('');
            setPhotoError('');
            setPhotoVerified(false);
            setPhotoVerifyMessage('');

        } else {

            if (signaturePreview) {
                URL.revokeObjectURL(signaturePreview);
            }

            setSignatureFile(null);
            setSignatureBase64('');
            setSignaturePreview('');
            setSignatureError('');
        }
    };

    const handleVerifyPhoto = async () => {

        if (!photoFile) {
            setPhotoVerifyMessage('Please upload your photograph first.');
            return;
        }

        try {

            setPhotoVerifying(true);
            setPhotoVerifyMessage('');
            setPhotoVerified(false);

            const formData = new FormData();
            formData.append('photo', photoFile);

            const response = await fetch(
                `${API_BASE_URL}/api/application/AI/verifyPhoto`,
                {
                    method: 'POST',
                    body: formData
                }
            );

            const result = await response.text();

            if (!response.ok) {
                setPhotoVerified(false);
                setPhotoVerifyMessage(result);
                return;
            }

            if (result.trim() === 'Photo validation successfully completed.') {
                setPhotoVerified(true);
                setPhotoVerifyMessage(result.trim());
            } else {
                setPhotoVerified(false);
                setPhotoVerifyMessage(result.trim());
            }
            if (result.trim() === 'Photo validation successfully completed.') {
                setPhotoVerified(true);
            } else {
                setPhotoVerified(false);
            }

            if (!response.ok) {
                throw new Error(result || 'Photo verification failed.');
            }

            setPhotoVerifyMessage(result);

            // Set true only after checking the actual AI response.
            // Update this condition according to checkImage() response.

        } catch (error) {

            setPhotoVerifyMessage(error.message || 'Unable to verify photograph.');

        } finally {

            setPhotoVerifying(false);

        }
    };

    const handleUploadPhotoSignature = async () => {

        if ((!photoFile && !photoBase64) || (!signatureFile && !signatureBase64)) {
            setPhotoSignatureMessage('Please upload both photograph and signature.');
            setPhotoSignatureSuccess(false);
            return;
        }

        if (photoFile && !photoVerified) {
            setPhotoSignatureMessage('Please verify your photograph first.');
            setPhotoSignatureSuccess(false);
            return;
        }

        if (photoError || signatureError) {
            setPhotoSignatureMessage('Please correct the image upload errors.');
            setPhotoSignatureSuccess(false);
            return;
        }

        if (!photoFile && !signatureFile && photoBase64 && signatureBase64) {
            setPhotoSignatureMessage('Photograph and signature are already uploaded.');
            setPhotoSignatureSuccess(true);
            return;
        }

        try {
            setPhotoSignatureUploading(true);
            setPhotoSignatureMessage('');
            setPhotoSignatureSuccess(false);

            const formData = new FormData();

            // Photo: New file or existing Base64
            if (photoFile) {
                formData.append('photo', photoFile);
            } else {
                const photoBlob = await fetch(
                    `data:image/jpeg;base64,${photoBase64}`
                ).then(res => res.blob());

                formData.append(
                    'photo',
                    new File([photoBlob], 'photo.jpg', { type: 'image/jpeg' })
                );
            }

            // Signature: New file or existing Base64
            if (signatureFile) {
                formData.append('signature', signatureFile);
            } else {
                const signatureBlob = await fetch(
                    `data:image/jpeg;base64,${signatureBase64}`
                ).then(res => res.blob());

                formData.append(
                    'signature',
                    new File([signatureBlob], 'signature.jpg', { type: 'image/jpeg' })
                );
            }

            const token = sessionStorage.getItem('token');

            const response = await fetch(
                `${API_BASE_URL}/api/application/Document/upload-photo-signature`,
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    body: formData
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Upload failed.');
            }

            setPhotoSignatureSuccess(true);
            setPhotoSignatureMessage(
                result.message || 'Photograph and signature uploaded successfully.'
            );

        } catch (error) {
            setPhotoSignatureSuccess(false);
            setPhotoSignatureMessage(
                error.message || 'Unable to upload photograph and signature.'
            );
        } finally {
            setPhotoSignatureUploading(false);
        }
    };

    const fetchPhotoSignature = async () => {

        try {

            setPhotoSignatureLoading(true);

            const token = sessionStorage.getItem('token');

            const response = await fetch(
                `${API_BASE_URL}/api/application/Document/fetch-photo-signature`,
                {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            console.log("Photo Signature API Response:", result);

            if (!response.ok || !result.success) {

                console.log("Photo Signature Fetch Failed:", result.message);

                return;
            }

            setPhotoBase64(result.photoBase64);
            setSignatureBase64(result.signatureBase64);

            setPhotoPreview(`data:image/jpeg;base64,${result.photoBase64}`);
            setSignaturePreview(`data:image/jpeg;base64,${result.signatureBase64}`);



        } catch (error) {

            console.error("Error fetching photograph and signature:", error);

        } finally {

            setPhotoSignatureLoading(false);

        }
    };

    useEffect(() => {
        fetchPhotoSignature();
    }, []);

    /* Education Qualification */
    const POST_CATEGORIES = [
        {
            category: "Category I",
            sub: "Bachelor Degree Level",
            color: "#2a9bc9",
            posts: [
                { key: "A", label: "Bachelor`s Degree", color: "#c026d3" },
                { key: "B", label: "Bachelor`s Degree with Computer Certificate/Diploma of minimum 6(six) months duration from a recognized Institute" },
                { key: "C", label: "Bachelor`s Degree with Computer Certificate/Diploma of minimum 6(six) months duration and Stenography Certificate from recognized Institute" },
                { key: "D", label: "Bachelor`s Degree in Library Science with Computer Certificate/Diploma of minimum 6(six) months duration from a recognized Institute." },
            ],
        },
        {
            category: "Category II",
            sub: "HSSLC Level",
            color: "#22b14c",
            posts: [
                { key: "E", label: "HSSLC or equivalent examination passed" },
                { key: "F", label: "HSSLC (Science) Examination passed" },
            ],
        },
        {
            category: "Category III",
            sub: "",
            color: "#b91c1c",
            posts: [
                { key: "G", label: "HSLC or equivalent Examination passed with valid LMV Driving Licence" },
            ],
        },
    ];

    const [postAnswers, setPostAnswers] = useState(
        Object.fromEntries("ABCDEFG".split("").map((k) => [k, "no"]))
    );

    const handlePostChange = (key, value) =>
        setPostAnswers((prev) => ({ ...prev, [key]: value }));

    const QUAL_ROWS = [
        { id: "hslc", label: "HSLC or equivalent examination passed", tone: "info", stream: { type: "none" } },
        { id: "hsslc", label: "HSSLC or equivalent examination passed", tone: "info", stream: { type: "select", options: ["Arts", "Science", "Commerce", "Vocational", "Other"] } },
        { id: "grad", label: "Graduate degree", tone: "success", stream: { type: "select", options: ["BA", "BSc", "BCom", "BCA", "BE / BTech", "Other"] } },
        { id: "dipcs", label: "Diploma in Computer Science", tone: "success", stream: { type: "select", options: ["DCA", "PGDCA", "Diploma (CS)", "Other"] } },
        /*{ id: "degcs", label: "Degree in computer science", tone: "success", stream: { type: "select", options: ["BCA", "BSc (CS)", "BE / BTech (CS)", "MCA", "Other"] } },*/
        { id: "other1", label: "Other higher qualification, if any, professional qualification etc", tone: "accent", stream: { type: "text" } },
        { id: "other2", label: "Other higher qualification, if any, professional qualification etc", tone: "accent", stream: { type: "text" } },
    ];

    const QUAL_EMPTY = {
        stream: "", marks: "", total: "", year: "",
        roll: "", school: "", board: "",
    };

    const calcPercent = (marks, total) => {
        const m = parseFloat(marks);
        const t = parseFloat(total);
        if (!Number.isFinite(m) || !Number.isFinite(t) || t <= 0) return "";
        return ((m / t) * 100).toFixed(2);
    };

    const [qualData, setQualData] = useState(
        Object.fromEntries(QUAL_ROWS.map((r) => [r.id, { ...QUAL_EMPTY }]))
    );

    const handleQualChange = (id, field, value) => {
        setQualData(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                [field]: value
            }
        }));

        setQualErrors(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                [field]: ""
            }
        }));
    };

    return (
        <>
            <style>{`

                .application-container {
                    width: 90%;
                    margin: 22px auto 35px;
                    color: #26364a;
                    font-family: Arial, sans-serif;
                }

                /* STEP PROGRESS */

                .application-container .reg-stepper {
                    background: #ffffff;
                    border: 1px solid #dce3ec;
                    border-radius: 12px;
                    padding: 17px 20px;
                    margin-bottom: 25px;
                    box-shadow: 0 3px 12px rgba(20, 45, 75, .06);
                }

                .application-container .reg-stepper ol {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }

                .application-container .reg-stepper li {
                    flex: 1;
                    min-width: 0;
                    position: relative;
                }

                .application-container .reg-stepper li button {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    width: 100%;
                    border: none;
                    background: transparent;
                    padding: 7px;
                    text-align: left;
                    cursor: default;
                    color: #8993a3;
                }

                .application-container .reg-stepper li.is-clickable button {
                    cursor: pointer;
                }

                .application-container .reg-stepper__num {
                    width: 38px;
                    height: 38px;
                    min-width: 38px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    border: 2px solid #cbd5e1;
                    font-size: 14px;
                    font-weight: 700;
                    color: #64748b;
                    background: #ffffff;
                    transition: all .25s ease;
                }

                .application-container .reg-stepper__txt {
                    font-size: 13px;
                    font-weight: 700;
                    color: #667085;
                    line-height: 1.4;
                }

                .application-container .reg-stepper__txt small {
                    display: block;
                    margin-top: 3px;
                    font-size: 11px;
                    font-weight: 400;
                    color: #98a2b3;
                }

                .application-container .reg-stepper li.is-active .reg-stepper__num {
                    background: #173f70;
                    border-color: #173f70;
                    color: #ffffff;
                    box-shadow: 0 0 0 4px rgba(23, 63, 112, .10);
                }

                .application-container .reg-stepper li.is-active .reg-stepper__txt {
                    color: #173f70;
                }

                .application-container .reg-stepper li.is-done .reg-stepper__num {
                    background: #198754;
                    border-color: #198754;
                    color: #ffffff;
                }

                .application-container .reg-stepper li.is-done .reg-stepper__txt {
                    color: #198754;
                }

                .application-container .reg-stepper li.is-clickable .reg-stepper__txt {
                    cursor: pointer;
                }

                /* STEP HEADING */

				@keyframes reg-step-head-fade {
				    from {
				        opacity: 0;
				        transform: translateY(6px);
				    }
				    to {
				        opacity: 1;
				        transform: translateY(0);
				    }
				}

				.application-container .reg-step__head {
				    margin: 20px 0 17px;
				}

				.application-container .reg-step__head.reg-step-head-animate {
				    animation: reg-step-head-fade .6s ease-out both;
				}

				@media (prefers-reduced-motion: reduce) {
				    .application-container .reg-step__head {
				        animation: none !important;
				    }
				}
				
				@keyframes regStepHeadAnimation {
				    from {
				        opacity: 0;
				        transform: translateY(10px);
				    }
				    to {
				        opacity: 1;
				        transform: translateY(0);
				    }
				}

				.application-container .reg-step__head.reg-step-head-animate {
				    animation: regStepHeadAnimation 0.6s ease-out forwards;
				}
				
				@keyframes reg-panel-fade {
				    from {
				        opacity: 0;
				        transform: translateY(8px);
				    }
				    to {
				        opacity: 1;
				        transform: translateY(0);
				    }
				}

				.reg-panel.reg-panel-animate {
				    animation: reg-panel-fade 0.6s ease-out both;
				}

				@media (prefers-reduced-motion: reduce) {
				    .reg-panel {
				        animation: none !important;
				    }
				}

                .application-container .reg-step__count {
                    color: #198754;
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    margin: 0 0 7px;
                }

                .application-container .reg-step__head h2 {
                    color: #17365d;
                    font-size: 24px;
                    font-weight: 700;
                    margin: 0;
                }

                /* FORM PANEL */

                .application-container .reg-panel {
                    background: #ffffff;
                    border: 1px solid #dce3ec;
                    border-radius: 10px;
                    overflow: hidden;
                    box-shadow: 0 3px 12px rgba(20, 45, 75, .05);
                }

                .application-container .reg-panel__head {
                    background: #f5f8fc;
                    border-bottom: 1px solid #e1e7ef;
                    padding: 15px 20px;
                }

                .application-container .reg-panel__head h3 {
                    margin: 0;
                    color: #17365d;
                    font-size: 16px;
                    font-weight: 700;
                }

                .application-container .reg-panel__body {
                    padding: 23px 20px;
                }

                /* FORM FIELDS */

                .application-container .reg-grid {
                    display: grid;
                    grid-template-columns: repeat(3, minmax(0, 1fr));
                    gap: 20px;
                }

                .application-container .reg-field {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    min-width: 0;
                }

                .application-container .reg-field label {
                    font-size: 13px;
                    font-weight: 600;
                    color: #344054;
                }

                .application-container .reg-req {
                    color: #dc3545;
                    font-weight: 700;
                }
				.application-container .reg-optional {
				    color: #2878bd;
				    font-size: 11px;
				    font-weight: 600;
				    font-style: normal;
				    margin-left: 6px;
				    white-space: nowrap;
				}
                .application-container .reg-input {
                    width: 100%;
                    box-sizing: border-box;
                    min-height: 42px;
                    padding: 9px 12px;
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                    background: #ffffff;
                    color: #26364a;
                    font-size: 14px;
                    outline: none;
                    transition: border-color .2s, box-shadow .2s;
                }

                .application-container .reg-input:focus {
                    border-color: #2878bd;
                    box-shadow: 0 0 0 3px rgba(40, 120, 189, .12);
                }

                /* ALERT */

                .application-container .reg-alert {
                    padding: 14px 16px;
                    border-radius: 7px;
                    font-size: 13px;
                    line-height: 1.5;
                }

                .application-container .reg-alert--ready {
                    background: #eef7ff;
                    border: 1px solid #c9e2fa;
                    color: #24577d;
                }

                /* STEP NAVIGATION */

                .application-container .reg-stepnav {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    margin-top: 20px;
                }

                .application-container .reg-stepnav__note {
                    color: #667085;
                    font-size: 13px;
                    margin: 0;
                }

                .application-container .reg-stepnav__end {
                    margin-left: auto;
                }

                .application-container .reg-btn {
                    min-width: 105px;
                    padding: 10px 19px;
                    border: 1px solid #cbd5e1;
                    border-radius: 6px;
                    background: #ffffff;
                    color: #344054;
                    font-size: 13px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all .2s ease;
                }

                .application-container .reg-btn:hover {
                    background: #f1f5f9;
                    border-color: #94a3b8;
                }

                .application-container .reg-btn--primary {
                    background: #173f70;
                    color: #ffffff;
                    border-color: #173f70;
                }

                .application-container .reg-btn--primary:hover {
                    background: #0f2e55;
                    border-color: #0f2e55;
                }

                /* RESPONSIVE */

                @media (max-width: 900px) {
                    .application-container {
                        width: 94%;
                    }

                    .application-container .reg-grid {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                    }
                }

                @media (max-width: 600px) {
                    .application-container {
                        width: 95%;
                    }

                    .application-container .reg-stepper ol {
                        flex-direction: column;
                        align-items: stretch;
                        gap: 10px;
                    }

                    .application-container .reg-stepper li {
                        width: 100%;
                    }

                    .application-container .reg-grid {
                        grid-template-columns: 1fr;
                    }

                    .application-container .reg-step__head h2 {
                        font-size: 20px;
                    }

                    .application-container .reg-panel__body {
                        padding: 16px;
                    }

                    .application-container .reg-stepnav {
                        flex-wrap: wrap;
                    }
                }
				/* STEP HEADING ANIMATION */

				@keyframes reg-step-head-fade {
				    from {
				        opacity: 0;
				        transform: translateY(8px);
				    }
				    to {
				        opacity: 1;
				        transform: translateY(0);
				    }
				}

				.application-container .reg-step__head {
				    margin: 20px 0 17px;
				}

				.application-container .reg-step__head.reg-step-head-animate {
				    animation: reg-step-head-fade 0.6s ease-out both;
				}


				/* FORM PANEL ANIMATION */

				@keyframes reg-panel-fade {
				    from {
				        opacity: 0;
				        transform: translateY(8px);
				    }
				    to {
				        opacity: 1;
				        transform: translateY(0);
				    }
				}

				.application-container .reg-panel.reg-panel-animate {
				    animation: reg-panel-fade 0.6s ease-out both;
				}


				/* REDUCED MOTION */

				@media (prefers-reduced-motion: reduce) {
				    .application-container .reg-step__head,
				    .application-container .reg-panel {
				        animation: none !important;
				    }
				}
				/* ================= MARTYR'S FAMILY INFORMATION ================= */

				.application-container .reg-panel:has(.reg-tag) .reg-panel__body {
				    width: 100%;
				}

				/* Information Tag */
				.application-container .reg-panel:has(.reg-tag) .reg-tag {
				    display: inline-block;
				    margin: 0 0 18px;
				    padding: 6px 11px;
				    color: #17365d;
				    background: #edf3fb;
				    border-radius: 20px;
				    font-size: 12px;
				    font-weight: 500;
				}

				/* Question */
				.application-container .reg-panel:has(.reg-tag) .reg-field {
				    width: 100%;
				    margin: 0;
				}

				.application-container .reg-panel:has(.reg-tag) .reg-field > label {
				    display: block;
				    margin-bottom: 10px;
				    color: #17365d;
				    font-size: 14px;
				    font-weight: 500;
				}

				/* Required Star */
				.application-container .reg-panel:has(.reg-tag) .reg-req {
				    color: #dc3545;
				    margin-left: 3px;
				}

				/* YES / NO Container */
				.application-container .reg-panel:has(.reg-tag) .reg-choices {
				    display: flex;
				    align-items: center;
				    gap: 12px;
				    flex-wrap: wrap;
				}

				/* Radio Cards */
				.application-container .reg-panel:has(.reg-tag) .reg-choice {
				    display: flex;
				    align-items: center;
				    gap: 9px;
				    width: 130px;
				    height: 46px;
				    padding: 0 15px;
				    border: 1px solid #b9c9dd;
				    border-radius: 9px;
				    background: #ffffff;
				    box-sizing: border-box;
				    cursor: pointer;
				    transition: all 0.2s ease;
				}

				.application-container .reg-panel:has(.reg-tag) .reg-choice:hover {
				    border-color: #1b4d82;
				    background: #f5f8fc;
				}

				/* Radio Button */
				.application-container .reg-panel:has(.reg-tag) .reg-choice input[type="radio"] {
				    width: 18px;
				    height: 18px;
				    margin: 0;
				    accent-color: #173f70;
				    cursor: pointer;
				}

				/* YES / NO Text */
				.application-container .reg-panel:has(.reg-tag) .reg-choice span {
				    color: #17365d;
				    font-size: 14px;
				    font-weight: 500;
				}

				/* Selected Card */
				.application-container .reg-panel:has(.reg-tag) .reg-choice:has(input:checked) {
				    border-color: #173f70;
				    background: #f0f5fc;
				}

				/* Mobile */
				@media (max-width: 576px) {
				    .application-container .reg-panel:has(.reg-tag) .reg-choice {
				        width: 115px;
				    }
				}
				/* ================= ADDRESS CHECKBOX ================= */

				.application-container .reg-address-toggle {
				    width: 100%;
				    margin-top: 16px;
				    padding: 14px 16px;
				    border: 1px dashed #b9c9dd;
				    border-radius: 9px;
				    background: #f8fafc;
				    box-sizing: border-box;
				    transition: all 0.2s ease;
				}

				.application-container .reg-address-toggle label {
				    display: flex;
				    align-items: center;
				    gap: 12px;
				    margin: 0;
				    cursor: pointer;
				    color: #17365d;
				    font-size: 14px;
				    font-weight: 600;
				}

				.application-container .reg-address-toggle input[type="checkbox"] {
				    width: 18px;
				    height: 18px;
				    margin: 0;
				    accent-color: #173f70;
				    cursor: pointer;
				    flex-shrink: 0;
				}

				.application-container .reg-address-toggle:has(input:checked) {
				    background: #edf3fb;
				    border: 1px solid #173f70;
				}

				/* ================= PRESENT ADDRESS PANEL ================= */

				.application-container .reg-present-address {
				    margin-top: 20px;
				    padding: 20px 18px;
				    border: 1px solid #dce3ed;
				    border-radius: 9px;
				    background: #ffffff;
				    animation: addressSlideDown 0.25s ease;
				}

				.application-container .reg-present-address h4 {
				    margin: -20px 0 20px;
				    padding: 0 8px;
				    display: table;
				    position: relative;
				    top: -11px;
				    background: #ffffff;
				    color: #17365d;
				    font-size: 15px;
				    font-weight: 700;
				}

				@keyframes addressSlideDown {
				    from {
				        opacity: 0;
				        transform: translateY(-8px);
				    }

				    to {
				        opacity: 1;
				        transform: translateY(0);
				    }
				}

				/* ================= MOBILE ================= */

				@media (max-width: 576px) {
				    .application-container .reg-address-toggle {
				        padding: 12px;
				    }

				    .application-container .reg-present-address {
				        padding: 16px 12px;
				    }
				}
				/* ================= CONTACT INFORMATION ================= */

				.application-container .reg-mobile-input {
				    display: flex;
				    align-items: stretch;
				    width: 100%;
				}

				.application-container .reg-mobile-prefix {
				    display: flex;
				    align-items: center;
				    justify-content: center;
				    min-width: 50px;
				    padding: 0 10px;
				    background: #f5f7fa;
				    border: 1px solid #b9c9dd;
				    border-right: 0;
				    border-radius: 8px 0 0 8px;
				    color: #17365d;
				    font-size: 14px;
				}

				.application-container .reg-mobile-input .reg-input {
				    flex: 1;
				    min-width: 0;
				    border-radius: 0 8px 8px 0;
				}

				.application-container .reg-field-hint {
				    display: block;
				    margin-top: 8px;
				    color: #64748b;
				    font-size: 12px;
				    line-height: 18px;
				}

				.application-container .reg-optional {
				    color: #64748b;
				    font-size: 13px;
				    font-weight: 400;
				}
				/* Validation Error */

				.application-container .reg-input--error {
				    border: 1px solid #dc3545 !important;
				}

				.application-container .reg-error-msg {
				    display: block;
				    margin-top: 6px;
				    color: #dc3545;
				    font-size: 12px;
				    font-weight: 500;
				}
				.custom-alert {
				    --duration: 2.5s;
				}

				/* ================= DYNAMIC DESIGNER ALERT ================= */

				.application-container ~ .custom-alert,
				.custom-alert {
				    --duration: 2.5s;
				    position: fixed;
				    top: 25px;
				    right: 25px;
				    z-index: 99999;
				    width: min(390px, calc(100% - 30px));
				    min-height: 78px;
				    display: flex;
				    align-items: center;
				    gap: 14px;
				    padding: 16px 42px 16px 16px;
				    box-sizing: border-box;
				    background: #ffffff;
				    border: 1px solid #e2e8f0;
				    border-left: 5px solid #198754;
				    border-radius: 10px;
				    box-shadow: 0 12px 35px rgba(15, 35, 60, 0.18);
				    animation: alertSlideIn 0.4s ease forwards;
				    overflow: hidden;
				}

				.custom-alert--success {
				    border-left-color: #198754;
				}

				.custom-alert--error {
				    border-left-color: #dc3545;
				}

				.custom-alert__icon {
				    width: 38px;
				    height: 38px;
				    min-width: 38px;
				    display: flex;
				    align-items: center;
				    justify-content: center;
				    border-radius: 50%;
				    font-size: 21px;
				    font-weight: 700;
				    background: #e8f7ee;
				    color: #198754;
				}

				.custom-alert--error .custom-alert__icon {
				    background: #fff0f0;
				    color: #dc3545;
				}

				.custom-alert__content {
				    display: flex;
				    flex-direction: column;
				    gap: 5px;
				    min-width: 0;
				}

				.custom-alert__content strong {
				    font-size: 14px;
				    color: #17365d;
				    font-weight: 700;
				}

				.custom-alert__content span {
				    font-size: 12px;
				    line-height: 1.5;
				    color: #64748b;
				    overflow-wrap: anywhere;
				}

				.custom-alert__close {
				    position: absolute;
				    top: 9px;
				    right: 10px;
				    width: 25px;
				    height: 25px;
				    display: flex;
				    align-items: center;
				    justify-content: center;
				    border: none;
				    border-radius: 50%;
				    background: transparent;
				    color: #8993a3;
				    font-size: 20px;
				    cursor: pointer;
				    transition: all 0.2s ease;
				}

				.custom-alert__close:hover {
				    background: #f1f5f9;
				    color: #dc3545;
				}

				/* Animated progress line */

				.custom-alert::after {
				    content: "";
				    position: absolute;
				    bottom: 0;
				    left: 0;
				    height: 3px;
				    width: 100%;
				    background: #198754;
				    transform-origin: left;
				    animation: alertProgress var(--duration) linear forwards;
				}

				.custom-alert--error::after {
				    background: #dc3545;
				}

				/* Entry animation */

				@keyframes alertSlideIn {
				    from {
				        opacity: 0;
				        transform: translateX(35px);
				    }
				    to {
				        opacity: 1;
				        transform: translateX(0);
				    }
				}

				/* Progress animation */

				@keyframes alertProgress {
				    from {
				        transform: scaleX(1);
				    }
				    to {
				        transform: scaleX(0);
				    }
				}

				/* Mobile responsive */

				@media (max-width: 576px) {
				    .custom-alert {
				        top: 12px;
				        right: 12px;
				        width: calc(100% - 24px);
				    }
				}

				@media (prefers-reduced-motion: reduce) {
				    .custom-alert,
				    .custom-alert::after {
				        animation: none;
				    }
				}
				/* PDF Upload Field */
				.reg-field input[type="file"] {
				    display: block;
				    width: 100%;
				    padding: 10px 12px;
				    margin-top: 8px;
				    background: #f8fafc;
				    border: 1px dashed #9ca3af;
				    border-radius: 6px;
				    font-size: 13px;
				    color: #374151;
				    cursor: pointer;
				    box-sizing: border-box;
				}

				.reg-field input[type="file"]:hover {
				    border-color: #2563eb;
				    background: #f0f7ff;
				}

				.reg-field input[type="file"]::file-selector-button {
				    background: #2563eb;
				    color: #ffffff;
				    border: none;
				    padding: 8px 16px;
				    margin-right: 12px;
				    border-radius: 4px;
				    font-size: 13px;
				    font-weight: 500;
				    cursor: pointer;
				}

				.reg-field input[type="file"]::file-selector-button:hover {
				    background: #1d4ed8;
				}

				.reg-sub-panel {
				    grid-column: 1 / -1;
				    background: #f5faff;
				    border: 1px solid #c9e2f5;
				    border-radius: 6px;
				    margin-top: 5px;
				    overflow: hidden;
				}

				.reg-sub-panel__head {
				    background: #e7f3fc;
				    border-bottom: 1px solid #c9e2f5;
				    padding: 10px 14px;
				}

				.reg-sub-panel__head h4 {
				    margin: 0;
				    color: #287ca8;
				    font-size: 14px;
				    font-weight: 600;
				}

				.reg-sub-panel__body {
				    padding: 15px;
				}
				.reg-divyang-type {
				    width: 100%;
				    min-width: 0;
				}

				.reg-divyang-select {
				    width: 100%;
				    height: 42px;
				    padding: 8px 12px;
				    font-size: 13px;
				    color: #333;
				    background-color: #fff;
				    border: 1px solid #ced4da;
				    border-radius: 5px;
				    cursor: pointer;
				    outline: none;
				}

				.reg-divyang-select:focus {
				    border-color: #80bdff;
				    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.12);
				}

				.reg-divyang-select option {
				    padding: 10px;
				    font-size: 13px;
				    white-space: normal;
				    line-height: 1.6;
				}

				/* Desktop */
				.reg-divyang-type {
				    width: 100%;
				    min-width: 0;
				}

				.reg-divyang-select {
				    width: 100%;
				    min-height: 42px;
				    padding: 9px 12px;
				    font-size: 13px;
				    border: 1px solid #ced4da;
				    border-radius: 5px;
				    background: #fff;
				    color: #333;
				}

				/* Mobile Responsive */
				@media (max-width: 768px) {

				    .reg-sub-panel {
				        width: 100%;
				        margin-top: 10px;
				    }

				    .reg-sub-panel__body {
				        padding: 12px;
				    }

				    .reg-sub-panel .reg-grid {
				        grid-template-columns: 1fr !important;
				        gap: 12px;
				    }

				    .reg-divyang-type {
				        width: 100%;
				    }

				    .reg-divyang-select {
				        width: 100%;
				        min-height: 44px;
				        font-size: 12px;
				        padding: 10px;
				    }

				    .reg-sub-panel__head h4 {
				        font-size: 13px;
				    }

				    .reg-field label {
				        font-size: 12px;
				        line-height: 1.5;
				    }
				}

				/* Small Mobile */
				@media (max-width: 480px) {

				    .reg-sub-panel__body {
				        padding: 10px;
				    }

				    .reg-divyang-select {
				        font-size: 12px;
				        min-height: 46px;
				    }

				    .reg-sub-panel .reg-grid {
				        grid-template-columns: 1fr !important;
				    }
				}
				/* Caste Information Panel - Same style as Divyang Information */
				.caste-info-panel {
				    grid-column: 1 / -1;
				    width: 100%;
				    background: #f4faff;
				    border: 1px solid #cfe2f3;
				    border-radius: 5px;
				    margin-top: 8px;
				    box-sizing: border-box;
				    overflow: hidden;
				}

				.caste-info-header {
				    background: #e5f3fc;
				    color: #3980a5;
				    font-weight: 600;
				    font-size: 13px;
				    padding: 10px 13px;
				    border-bottom: 1px solid #cfe2f3;
				}

				.caste-info-body {
				    display: grid;
				    grid-template-columns: 1fr;
				    gap: 18px;
				    padding: 14px;
				    box-sizing: border-box;
				}

				.caste-info-panel.has-other-caste .caste-info-body {
				    grid-template-columns: 1fr 1fr;
				}

				.caste-info-body .reg-field {
				    min-width: 0;
				    margin: 0;
				}

				.caste-info-body .reg-input {
				    width: 100%;
				    box-sizing: border-box;
				}

				/* Mobile Responsive */
				@media (max-width: 600px) {
				    .caste-info-body,
				    .caste-info-panel.has-other-caste .caste-info-body {
				        grid-template-columns: 1fr;
				        gap: 12px;
				        padding: 11px;
				    }
				}


				.other-religion-panel {
				    width: 100%;
				    max-width: 100%;
				    grid-column: 1 / -1;
				    box-sizing: border-box;

				    margin-top: 12px;
				    margin-bottom: 15px;

				    border: 1px solid #c9e2f1;
				    border-radius: 5px;
				    overflow: hidden;
				    background: #f4faff;
				}

				.other-religion-header {
				    background: #e1f1fa;
				    color: #39718e;
				    padding: 9px 12px;
				    font-size: 13px;
				    font-weight: 500;
				    border-bottom: 1px solid #c9e2f1;
				}

				.other-religion-body {
				    padding: 12px;
				    display: grid;
				    grid-template-columns: repeat(3, 1fr);
				    gap: 15px;
				}

				.other-religion-body .reg-input {
				    width: 100%;
				    box-sizing: border-box;
				}
				
				.caste-sub-panel {
				    width: 100%;
				    max-width: 100%;
				    box-sizing: border-box;
				    grid-column: 1 / -1;
				    margin-top: 12px;
				    margin-bottom: 15px;
				}

				.caste-sub-body {
				    display: grid;
				    grid-template-columns: repeat(2, minmax(0, 1fr));
				    gap: 15px;
				    padding: 12px;
				}

				.caste-sub-body .reg-input {
				    width: 100%;
				    box-sizing: border-box;
				}

				@media (max-width: 768px) {
				    .caste-sub-body {
				        grid-template-columns: 1fr;
				    }
				}

				/* Ex-Serviceman Information Panel */
				.caste-sub-panel {
				    width: 100%;
				    margin-top: 12px;
				    margin-bottom: 15px;
				    border: 1px solid #c9e2f1;
				    border-radius: 5px;
				    overflow: hidden;
				    background: #f4faff;
				    box-sizing: border-box;
				}

				/* Panel Header */
				.caste-sub-header {
				    background: #e1f1fa;
				    color: #39718e;
				    padding: 9px 12px;
				    font-size: 13px;
				    font-weight: 500;
				    border-bottom: 1px solid #c9e2f1;
				}

				/* Panel Body */
				.caste-sub-body {
				    padding: 12px;
				    display: grid;
				    grid-template-columns: repeat(2, minmax(0, 1fr));
				    gap: 15px;
				}

				.caste-sub-body .reg-field {
				    width: 100%;
				    min-width: 0;
				}

				.caste-sub-body .reg-input {
				    width: 100%;
				    box-sizing: border-box;
				}

				/* Mobile Responsive */
				@media (max-width: 768px) {
				    .caste-sub-body {
				        grid-template-columns: 1fr;
				    }
				}
				/* =========================================
				   MARTYR FAMILY - EXISTING PDF CARD
				========================================= */

				.reg-field .martyr-pdf-card {
				    display: flex !important;
				    align-items: center !important;
				    gap: 12px !important;

				    width: calc(100% - 25px) !important;
				    max-width: calc(100% - 25px) !important;
				    min-width: 0 !important;

				    box-sizing: border-box !important;
				    padding: 12px 15px !important;
				    margin: 10px 25px 12px 0 !important;

				    background: #f5faf7 !important;
				    border: 1px solid #cfe5d7 !important;
				    border-radius: 8px !important;

				    overflow: hidden !important;
				}

				/* PDF Icon */
				.martyr-pdf-icon {
				    width: 44px;
				    height: 48px;
				    min-width: 44px;

				    display: flex;
				    align-items: center;
				    justify-content: center;

				    background: #fff0f0;
				    color: #dc3545;

				    border: 1px solid #f3d0d0;
				    border-radius: 7px;

				    font-size: 27px;
				}

				.martyr-pdf-icon svg {
				    width: 26px;
				    height: 30px;
				}

				/* PDF Information */
				.reg-field .martyr-pdf-info {
				    flex: 1 1 auto !important;
				    min-width: 0 !important;
				}

				.reg-field .martyr-pdf-title {
				    font-size: 13px !important;
				    font-weight: 600 !important;
				    color: #263b50 !important;
				    margin-bottom: 5px !important;
				}

				.reg-field .martyr-pdf-status {
				    display: flex !important;
				    align-items: center !important;
				    gap: 6px !important;

				    font-size: 11px !important;
				    color: #398253 !important;
				}

				.reg-field .martyr-pdf-dot {
				    width: 7px !important;
				    height: 7px !important;
				    min-width: 7px !important;

				    background: #36a269 !important;
				    border-radius: 50% !important;
				}

				/* View PDF Button */
				.reg-field .martyr-pdf-view {
				    display: inline-flex !important;
				    align-items: center !important;
				    justify-content: center !important;
				    gap: 7px !important;

				    padding: 8px 13px !important;
				    margin-left: auto !important;
				    flex-shrink: 0 !important;

				    background: #287b50 !important;
				    color: #ffffff !important;

				    text-decoration: none !important;
				    border-radius: 5px !important;

				    font-size: 12px !important;
				    font-weight: 600 !important;
				    white-space: nowrap !important;

				    transition: background 0.2s ease !important;
				}

				.reg-field .martyr-pdf-view:hover {
				    background: #1e613e !important;
				}

				/* =========================================
				   PDF UPLOAD BOX
				========================================= */

				.reg-field .martyr-upload-box {
				    display: block !important;

				    width: calc(100% - 25px) !important;
				    max-width: calc(100% - 25px) !important;
				    min-width: 0 !important;

				    box-sizing: border-box !important;
				    margin: 0 25px 0 0 !important;
				    padding: 12px !important;

				    background: #fafbfc !important;
				    border: 1px dashed #bdcbd6 !important;
				    border-radius: 7px !important;
				}

				.reg-field .martyr-upload-box input[type="file"] {
				    display: block !important;

				    width: 100% !important;
				    max-width: 100% !important;
				    min-width: 0 !important;

				    box-sizing: border-box !important;
				    margin: 0 !important;

				    font-size: 12px !important;
				    color: #46576a !important;
				}

				.reg-field .martyr-upload-hint {
				    display: block !important;
				    margin-top: 7px !important;

				    color: #788797 !important;
				    font-size: 11px !important;
				}

				/* =========================================
				   MOBILE RESPONSIVE
				========================================= */

				@media (max-width: 480px) {

				    .reg-field .martyr-pdf-card {
				        flex-wrap: wrap !important;
				        padding: 10px !important;
				    }

				    .reg-field .martyr-pdf-view {
				        margin-left: auto !important;
				    }

				    .reg-field .martyr-pdf-title {
				        font-size: 12px !important;
				    }

				    .reg-field .martyr-upload-box {
				        padding: 9px !important;
				    }
				}
				.document-panel {
				    margin-bottom: 20px;
				}

				.document-required {
				    font-size: 11px;
				    color: #d97706;
				    background: #fff7ed;
				    padding: 6px 11px;
				    border-radius: 20px;
				    font-weight: 600;
				}

				.document-intro {
				    background: #eff6ff;
				    border: 1px solid #dbeafe;
				    color: #315b86;
				    padding: 12px 15px;
				    border-radius: 7px;
				    font-size: 13px;
				    margin-bottom: 20px;
				}

				.document-intro i {
				    margin-right: 8px;
				    color: #2878bd;
				}

				.document-upload-grid {
				    display: grid;
				    grid-template-columns: repeat(2, minmax(0, 1fr));
				    gap: 20px;
				}

				.document-card {
				    border: 1px solid #dce5e9;
				    border-radius: 10px;
				    padding: 18px;
				    background: #fff;
				    min-width: 0;
				}

				.document-card__header {
				    display: flex;
				    align-items: center;
				    gap: 12px;
				    padding-bottom: 14px;
				    border-bottom: 1px solid #edf1f3;
				}

				.document-card__icon {
				    width: 42px;
				    height: 42px;
				    border-radius: 9px;
				    display: flex;
				    align-items: center;
				    justify-content: center;
				    font-size: 19px;
				}

				.photo-icon {
				    background: #eaf3ff;
				    color: #2878bd;
				}

				.signature-icon {
				    background: #e9f8f0;
				    color: #26965d;
				}

				.document-card__header h4 {
				    margin: 0 0 4px;
				    font-size: 15px;
				    color: #263746;
				}

				.document-card__header p {
				    margin: 0;
				    font-size: 11px;
				    color: #7b8994;
				}

				.document-instructions {
				    background: #f7f9fb;
				    border-radius: 7px;
				    padding: 12px;
				    margin: 14px 0;
				}

				.document-instructions div {
				    font-size: 12px;
				    color: #536575;
				    margin: 7px 0;
				}

				.document-instructions i {
				    color: #26965d;
				    margin-right: 7px;
				}

				.document-preview {
				    height: 150px;
				    border: 1px dashed #bdcbd5;
				    border-radius: 8px;
				    background: #f8fafc;
				    display: flex;
				    align-items: center;
				    justify-content: center;
				    overflow: hidden;
				    margin-bottom: 13px;
				}

				.document-preview img {
				    max-width: 100%;
				    max-height: 140px;
				    object-fit: contain;
				}

				.signature-preview img {
				    max-width: 90%;
				    max-height: 100px;
				}

				.document-placeholder {
				    display: flex;
				    flex-direction: column;
				    align-items: center;
				    gap: 8px;
				    color: #9aa9b5;
				}

				.document-placeholder i {
				    font-size: 34px;
				}

				.document-placeholder span {
				    font-size: 12px;
				}

				.document-upload-btn {
				    display: flex;
				    align-items: center;
				    justify-content: center;
				    gap: 8px;
				    width: 100%;
				    padding: 11px;
				    background: #eaf3ff;
				    color: #2674b5;
				    border: 1px solid #c9def5;
				    border-radius: 7px;
				    font-size: 13px;
				    font-weight: 600;
				    cursor: pointer;
				    box-sizing: border-box;
				}

				.document-upload-btn:hover {
				    background: #dcecff;
				}

				.document-selected {
				    display: flex;
				    align-items: center;
				    gap: 7px;
				    margin-top: 12px;
				    color: #248653;
				    font-size: 11px;
				    overflow-wrap: anywhere;
				}

				.document-selected button {
				    margin-left: auto;
				    border: none;
				    background: transparent;
				    color: #dc4545;
				    cursor: pointer;
				    font-size: 11px;
				    font-weight: 600;
				}

				.document-error {
				    margin-top: 10px;
				    padding: 9px;
				    background: #fff1f1;
				    color: #d33c3c;
				    border-radius: 5px;
				    font-size: 11px;
				}

				.document-error i {
				    margin-right: 6px;
				}

				.document-bottom-note {
				    margin-top: 18px;
				    font-size: 12px;
				    color: #657786;
				}

				.document-bottom-note i {
				    color: #26965d;
				    margin-right: 7px;
				}

				@media (max-width: 700px) {
				    .document-upload-grid {
				        grid-template-columns: 1fr;
				    }

				    .document-card {
				        padding: 14px;
				    }
				}
				.photo-verify-btn {
				    width: 100%;
				    margin-top: 10px;
				    padding: 11px;
				    background: #198754;
				    color: #fff;
				    border: none;
				    border-radius: 7px;
				    font-size: 13px;
				    font-weight: 600;
				    cursor: pointer;
				}

				.photo-verify-btn:hover {
				    background: #146c43;
				}

				.photo-verify-btn:disabled {
				    opacity: 0.6;
				    cursor: not-allowed;
				}
				.photo-verify-success {
				    margin-top: 10px;
				    padding: 10px;
				    background: #eaf8ef;
				    color: #21864e;
				    border-radius: 6px;
				    font-size: 12px;
				}
				.photo-verify-btn {
				    display: block !important;
				    width: 100% !important;
				    min-height: 38px !important;
				    margin-top: 10px;
				    padding: 10px !important;
				    background: #198754 !important;
				    color: #ffffff !important;
				    border: none !important;
				    border-radius: 7px;
				    font-size: 13px !important;
				    font-weight: 600 !important;
				    line-height: normal !important;
				    text-align: center !important;
				    cursor: pointer;
				    opacity: 1 !important;
				}

				.photo-verify-btn.photo-verified {
				    background: #e8f7ee !important;
				    color: #198754 !important;
				    border: 1px solid #a9dfbd !important;
				    cursor: default;
				}
				.photo-verify-error {
				    margin-top: 10px;
				    padding: 10px;
				    background: #fff1f1;
				    color: #d93025;
				    border: 1px solid #f5c2c2;
				    border-radius: 6px;
				    font-size: 12px;
				}

				.photo-verify-success {
				    margin-top: 10px;
				    padding: 10px;
				    background: #e8f7ee;
				    color: #198754;
				    border: 1px solid #c5e8d1;
				    border-radius: 6px;
				    font-size: 12px;
				}
				.document-submit-area {
				    margin-top: 22px;
				    text-align: center;
				}

				.document-submit-btn {
				    min-width: 280px;
				    padding: 12px 24px;
				    background: #198754;
				    color: #fff;
				    border: none;
				    border-radius: 7px;
				    font-size: 14px;
				    font-weight: 600;
				    cursor: pointer;
				}

				.document-submit-btn i {
				    margin-left: 9px;
				}

				.document-submit-btn:hover:not(:disabled) {
				    background: #146c43;
				}

				.document-submit-btn:disabled {
				    background: #aab7b0;
				    cursor: not-allowed;
				    opacity: 0.8;
				}
				.reg-validation-summary {
				    margin: 20px 0;
				    padding: 16px 20px;
				    background: #fff5f5;
				    border: 1px solid #f1bcbc;
				    border-left: 4px solid #dc3545;
				    border-radius: 7px;
				}

				.reg-validation-summary__header {
				    display: flex;
				    align-items: center;
				    gap: 12px;
				}

				.reg-validation-summary__icon {
				    width: 26px;
				    height: 26px;
				    min-width: 26px;
				    display: flex;
				    align-items: center;
				    justify-content: center;
				    background: #dc3545;
				    color: white;
				    border-radius: 50%;
				    font-weight: bold;
				}

				.reg-validation-summary h4 {
				    margin: 0 0 4px;
				    color: #b42318;
				    font-size: 15px;
				}

				.reg-validation-summary p {
				    margin: 0;
				    color: #7f1d1d;
				    font-size: 13px;
				}

				.reg-validation-summary__list {
				    margin: 14px 0 0;
				    padding-left: 20px;
				}

				.reg-validation-summary__list li {
				    color: #b42318;
				    font-size: 13px;
				    margin-bottom: 7px;
				    line-height: 1.5;
				}
				/* ===== Theme: edit only these ===== */
				.pt {
				    --pt-head-from: #0f2a4a;
				    --pt-head-to: #1d4f8c;
				    --pt-text: #1f2937;
				    --pt-muted: #6b7280;
				    --pt-border: #dbe1ea;
				    --pt-required: #dc2626;
				    --pt-radius: 10px;
				    --pt-pad-y: 7px;
				    --pt-pad-x: 12px;
				    --pt-font: 13px;

				    --tone-info: #1d6fd1;
				    --tone-success: #12935a;
				    --tone-danger: #d23a3a;

				    --yes: #12935a;
				    --no: #64748b;
				    --speed: 0.25s;
				}

				.pt-tone--info    { --tone: var(--tone-info); }
				.pt-tone--success { --tone: var(--tone-success); }
				.pt-tone--danger  { --tone: var(--tone-danger); }

				/* ===== Container ===== */
				.pt {
				    border: 1px solid var(--pt-border);
				    border-radius: var(--pt-radius);
				    overflow-x: auto;
				    background: #fff;
				    box-shadow: 0 2px 10px rgb(15 42 74 / 0.06);
				}

				.pt__table {
				    width: 100%;
				    min-width: 680px;
				    border-collapse: collapse;
				    font-size: var(--pt-font);
				    color: var(--pt-text);
				}
				.pt__col-cat { width: 170px; }
				.pt__col-ans { width: 140px; }

				.pt__table th,
				.pt__table td {
				    padding: var(--pt-pad-y) var(--pt-pad-x);
				    border-bottom: 1px solid var(--pt-border);
				    vertical-align: middle;
				}

				/* ===== Header ===== */
				.pt__table thead th {
				    padding: 10px var(--pt-pad-x);
				    background: linear-gradient(90deg, var(--pt-head-from), var(--pt-head-to));
				    color: #fff;
				    font-size: 11.5px;
				    font-weight: 600;
				    letter-spacing: 0.07em;
				    text-transform: uppercase;
				    text-align: left;
				    border-bottom: 0;
				}
				.pt__table thead th:last-child { text-align: center; }

				/* ===== Category cell ===== */
				.pt__cat {
				    position: relative;
				    text-align: left;
				    background: linear-gradient(90deg,
				        color-mix(in srgb, var(--tone) 14%, white),
				        color-mix(in srgb, var(--tone) 4%, white));
				    border-right: 1px solid var(--pt-border);
				}
				.pt__cat::before {
				    content: "";
				    position: absolute;
				    inset: 0 auto 0 0;
				    width: 4px;
				    background: var(--tone);
				}
				.pt__cat span {
				    display: block;
				    font-weight: 700;
				    color: var(--tone);
				}
				.pt__cat small {
				    display: block;
				    margin-top: 2px;
				    font-size: 11.5px;
				    font-weight: 500;
				    color: var(--pt-muted);
				}

				.pt__table tbody tr.is-first > * { border-top: 2px solid var(--pt-border); }
				.pt__table tbody tr:first-child > * { border-top: 0; }
				.pt__table tbody tr:last-child > * { border-bottom: 0; }

				/* ===== Row entrance animation ===== */
				.pt__row {
				    animation: pt-in 0.45s ease both;
				    animation-delay: calc(var(--i) * 60ms);
				}
				@keyframes pt-in {
				    from { opacity: 0; transform: translateY(8px); }
				    to   { opacity: 1; transform: none; }
				}

				/* ===== Qualification cell ===== */
				.pt__qual {
				    position: relative;
				    transition: background var(--speed);
				}
				.pt__qual::before {                 /* accent bar, grows when Yes */
				    content: "";
				    position: absolute;
				    inset: 0 auto 0 0;
				    width: 3px;
				    background: var(--tone);
				    transform: scaleY(0);
				    transition: transform var(--speed) ease;
				}

				.pt__key {
				    display: inline-grid;
				    place-items: center;
				    width: 22px;
				    height: 22px;
				    margin-right: 10px;
				    border-radius: 50%;
				    font-size: 11.5px;
				    font-weight: 700;
				    color: var(--tone);
				    background: color-mix(in srgb, var(--tone) 12%, white);
				    border: 1px solid color-mix(in srgb, var(--tone) 30%, white);
				    vertical-align: top;
				    transition: background var(--speed), color var(--speed), transform var(--speed);
				}
				.pt__text { display: inline-block; width: calc(100% - 36px); line-height: 1.4; }

				.pt__req {
				    margin-left: 3px;
				    color: var(--pt-required);
				    font-weight: 700;
				    text-decoration: none;
				}

				/* ===== Row states ===== */
				.pt__row:hover .pt__qual,
				.pt__row:hover .pt__ans {
				    background: color-mix(in srgb, var(--tone) 5%, white);
				}
				.pt__row.is-yes .pt__qual,
				.pt__row.is-yes .pt__ans {
				    background: color-mix(in srgb, var(--tone) 9%, white);
				}
				.pt__row.is-yes .pt__qual::before { transform: scaleY(1); }
				.pt__row.is-yes .pt__key {
				    color: #fff;
				    background: var(--tone);
				    border-color: var(--tone);
				    animation: pt-pop 0.35s ease;
				}
				@keyframes pt-pop {
				    0%   { transform: scale(1); }
				    50%  { transform: scale(1.3); }
				    100% { transform: scale(1); }
				}

				/* ===== Sliding Yes / No switch ===== */
				.pt__ans { text-align: center; transition: background var(--speed); }

				.pt__seg {
				    position: relative;
				    display: inline-grid;
				    grid-template-columns: 1fr 1fr;
				    padding: 2px;
				    border-radius: 8px;
				    background: #e8ecf2;
				}
				.pt__seg::before {                  /* sliding thumb */
				    content: "";
				    position: absolute;
				    top: 2px;
				    bottom: 2px;
				    left: 2px;
				    width: calc(50% - 2px);
				    border-radius: 6px;
				    background: var(--no);
				    box-shadow: 0 1px 3px rgb(15 23 42 / 0.3);
				    transform: translateX(100%);
				    transition: transform var(--speed) cubic-bezier(.4, 1.3, .6, 1), background var(--speed);
				}
				.pt__seg[data-value="yes"]::before {
				    transform: translateX(0);
				    background: var(--yes);
				}

				.pt__opt {
				    position: relative;
				    z-index: 1;
				    cursor: pointer;
				}
				.pt__opt input {
				    position: absolute;
				    inset: 0;
				    opacity: 0;
				    cursor: pointer;
				}
				.pt__opt span {
				    display: block;
				    min-width: 46px;
				    padding: 4px 10px;
				    text-align: center;
				    font-size: 12px;
				    font-weight: 600;
				    color: var(--pt-muted);
				    transition: color var(--speed);
				}
				.pt__opt input:checked + span { color: #fff; }
				.pt__opt input:focus-visible + span {
				    outline: 2px solid #2563eb;
				    outline-offset: 1px;
				    border-radius: 6px;
				}

				/* ===== Accessibility + mobile ===== */
				@media (prefers-reduced-motion: reduce) {
				    .pt__row, .pt__row *, .pt__seg::before { animation: none !important; transition: none !important; }
				}
				@media (max-width: 700px) {
				    .pt__col-cat { width: 120px; }
				}
				/* ===== Theme: edit only these ===== */
				.qd {
				    --qd-head-from: #0f2a4a;
				    --qd-head-to: #1d4f8c;
				    --qd-text: #1f2937;
				    --qd-muted: #6b7280;
				    --qd-border: #dbe1ea;
				    --qd-radius: 10px;
				    --qd-font: 13px;
				    --qd-input-h: 34px;

				    --tone-info: #1d6fd1;
				    --tone-success: #12935a;
				    --tone-accent: #7c3aed;

				    --speed: 0.22s;
				}

				.qd-tone--info    { --tone: var(--tone-info); }
				.qd-tone--success { --tone: var(--tone-success); }
				.qd-tone--accent  { --tone: var(--tone-accent); }

				/* ===== Intro text ===== */
				.qd__title {
				    margin: 0 0 2px;
				    font-size: 12.5px;
				    font-weight: 700;
				    letter-spacing: 0.04em;
				    text-transform: uppercase;
				    color: #1d4f8c;
				}
				.qd__note {
				    margin: 0 0 12px;
				    font-size: 12px;
				    color: #6b7280;
				}

				/* ===== Container ===== */
				.qd {
				    overflow-x: auto;
				    border: 1px solid var(--qd-border);
				    border-radius: var(--qd-radius);
				    background: #fff;
				    box-shadow: 0 2px 10px rgb(15 42 74 / 0.06);
				}

				.qd__table {
				    width: 100%;
				    min-width: 1100px;
				    border-collapse: separate;
				    border-spacing: 0;
				    font-size: var(--qd-font);
				    color: var(--qd-text);
				}

				.qd__table th,
				.qd__table td {
				    padding: 8px 10px;
				    border-bottom: 1px solid var(--qd-border);
				    vertical-align: middle;
				}
				.qd__table tbody tr:last-child > * { border-bottom: 0; }

				/* ===== Header ===== */
				.qd__table thead th {
				    padding: 11px 10px;
				    background: linear-gradient(90deg, var(--qd-head-from), var(--qd-head-to));
				    color: #fff;
				    font-size: 11.5px;
				    font-weight: 600;
				    letter-spacing: 0.05em;
				    text-transform: uppercase;
				    text-align: center;
				    border-bottom: 0;
				    white-space: nowrap;
				}
				.qd__table thead th.qd__sticky { text-align: left; }

				/* ===== Sticky first column ===== */
				.qd__sticky {
				    position: sticky;
				    left: 0;
				    z-index: 2;
				    min-width: 220px;
				    max-width: 240px;
				}
				.qd__table thead .qd__sticky { z-index: 3; }

				/* ===== Row label ===== */
				.qd__label {
				    position: relative;
				    padding-left: 26px !important;
				    text-align: left;
				    font-weight: 600;
				    line-height: 1.35;
				    background: linear-gradient(90deg,
				        color-mix(in srgb, var(--tone) 12%, white),
				        color-mix(in srgb, var(--tone) 4%, white));
				    border-right: 1px solid var(--qd-border);
				    transition: background var(--speed);
				}
				.qd__label::before {                 /* left bar */
				    content: "";
				    position: absolute;
				    inset: 0 auto 0 0;
				    width: 4px;
				    background: var(--tone);
				}
				.qd__dot {
				    position: absolute;
				    left: 13px;
				    top: 50%;
				    width: 7px;
				    height: 7px;
				    margin-top: -3.5px;
				    border-radius: 50%;
				    background: var(--tone);
				    opacity: 0.35;
				    transition: opacity var(--speed), transform var(--speed);
				}
				.qd__row.is-filled .qd__dot {
				    opacity: 1;
				    transform: scale(1.4);
				}

				/* ===== Row animation + hover ===== */
				.qd__row {
				    animation: qd-in 0.45s ease both;
				    animation-delay: calc(var(--i) * 60ms);
				}
				@keyframes qd-in {
				    from { opacity: 0; transform: translateY(8px); }
				    to   { opacity: 1; transform: none; }
				}
				.qd__row td { transition: background var(--speed); }
				.qd__row:hover td { background: color-mix(in srgb, var(--tone) 4%, white); }
				.qd__row.is-filled td { background: color-mix(in srgb, var(--tone) 6%, white); }

				/* ===== Inputs ===== */
				.qd__input {
				    width: 80%;
				    min-width: 70px;
				    height: var(--qd-input-h);
				    padding: 0 10px;
				    font: inherit;
				    color: var(--qd-text);
				    background: #fff;
				    border: 1px solid #cdd5e0;
				    border-radius: 7px;
				    outline: none;
				    transition: border-color var(--speed), box-shadow var(--speed), background var(--speed);
				}
				.qd__input::placeholder { color: #a3adbb; }
				.qd__input:hover { border-color: color-mix(in srgb, var(--tone) 55%, #cdd5e0); }
				.qd__input:focus {
				    border-color: var(--tone);
				    box-shadow: 0 0 0 3px color-mix(in srgb, var(--tone) 18%, transparent);
				}

				.qd__input--ro {
				    background: #eef1f6;
				    color: #334155;
				    font-weight: 600;
				    text-align: center;
				    cursor: default;
				}
				.qd__input--ro:focus { box-shadow: none; border-color: #cdd5e0; }

				/* remove number spinners */
				.qd__input[type="number"] { -moz-appearance: textfield; }
				.qd__input[type="number"]::-webkit-outer-spin-button,
				.qd__input[type="number"]::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }

				.qd__na {
				    display: block;
				    text-align: center;
				    color: #b6bfcc;
				}

				/* ===== Column widths ===== */
				.qd__table th:nth-child(2),  .qd__table td:nth-child(2)  { min-width: 140px; }
				.qd__table th:nth-child(8),  .qd__table td:nth-child(8)  { min-width: 170px; }
				.qd__table th:nth-child(9),  .qd__table td:nth-child(9)  { min-width: 170px; }

				/* ===== Accessibility ===== */
				@media (prefers-reduced-motion: reduce) {
				    .qd__row, .qd__row * { animation: none !important; transition: none !important; }
				}

				.qd__input--error {
				    border: 1px solid #dc3545 !important;
				    background-color: #fffafa;
				}

				.qd__input--error:focus {
				    border-color: #dc3545 !important;
				    box-shadow: 0 0 0 2px rgba(220, 53, 69, 0.10);
				    outline: none;
				}

				.qd__error {
				    color: #dc3545;
				    font-size: 10px;
				    line-height: 1.4;
				    margin-top: 4px;
				    font-weight: 500;
				    min-width: 90px;
				}
				.qd__roll-format {
				    display: flex;
				    align-items: center;
				    gap: 10px;
				    margin-bottom: 8px;
				    white-space: nowrap;
				    font-size: 12px;
				}

				.qd__roll-format label {
				    display: flex;
				    align-items: center;
				    gap: 4px;
				    cursor: pointer;
				}

				.qd__roll-inputs {
				    display: flex;
				    gap: 5px;
				}

				.qd__roll-inputs .qd__input {
				    min-width: 0;
				    width: 50%;
				}

				/* Main Child Details Section */
				.children-section {
				    width: 100%;
				    border: 1px solid #c9dce8;
				    border-radius: 5px;
				    background: #f5faff;
				    margin-top: 20px;
				    margin-bottom: 20px;
				    overflow: hidden;
				}

				/* Header */
				.children-header {
				    background: #e1f1f8;
				    color: #31566d;
				    font-size: 13px;
				    font-weight: 600;
				    padding: 9px 12px;
				    border-bottom: 1px solid #c9dce8;
				}

				/* Body */
				.children-body {
				    padding: 15px;
				}


				/* Married field */
				.reg-field:has(select[name="isMarried"]) {
				    width: 100%;
				}

				/* Child Details Main Section */
				.children-section {
				    grid-column: 1 / -1 !important;
				    width: 100% !important;
				    max-width: 100% !important;
				    min-width: 0;
				    box-sizing: border-box;
				    border: 1px solid #c9dce8;
				    border-radius: 5px;
				    background: #f5faff;
				    margin-top: 15px;
				    margin-bottom: 20px;
				    overflow: hidden;
				}

				/* Header */
				.children-header {
				    background: #e1f1f8;
				    color: #31566d;
				    font-size: 13px;
				    font-weight: 600;
				    padding: 9px 12px;
				    border-bottom: 1px solid #c9dce8;
				}

				/* Body */
				.children-body {
				    width: 100%;
				    padding: 15px;
				    box-sizing: border-box;
				}

				/* Children YES/NO dropdown */
				.children-question {
				    width: 40%;
				    max-width: 450px;
				    margin-bottom: 18px;
				}

				.children-question label {
				    display: block;
				    font-size: 13px;
				    font-weight: 600;
				    margin-bottom: 7px;
				}

				.children-question .reg-input {
				    width: 100%;
				}

				/* Child list */
				.children-list {
				    display: flex;
				    flex-direction: column;
				    width: 100%;
				    gap: 12px;
				}

				/* Individual child row */
				.child-card {
				    width: 100%;
				    padding: 14px;
				    box-sizing: border-box;
				    background: #ffffff;
				    border: 1px solid #d5e1e9;
				    border-radius: 5px;
				}

				/* Three fields in one row */
				.child-fields {
				    display: grid;
				    grid-template-columns: repeat(3, minmax(0, 1fr));
				    gap: 18px;
				    width: 100%;
				}

				.child-fields .reg-field {
				    width: 100%;
				    min-width: 0;
				    margin: 0;
				}

				.child-fields .reg-field label {
				    display: block;
				    margin-bottom: 6px;
				    font-size: 13px;
				    font-weight: 500;
				}

				.child-fields .reg-input {
				    width: 100%;
				    box-sizing: border-box;
				}

				/* Add Child */
				.children-add-btn {
				    width: auto;
				    min-width: 115px;
				    padding: 9px 16px;
				    background: #e8f1f7;
				    color: #31566d;
				    border: 1px solid #9bb7c9;
				    border-radius: 4px;
				    font-size: 13px;
				    font-weight: 600;
				    cursor: pointer;
				}

				.children-add-btn:hover {
				    background: #d6e9f4;
				}

				/* Responsive */
				@media (max-width: 768px) {
				    .children-section {
				        grid-column: 1 / -1 !important;
				    }

				    .children-question {
				        width: 100%;
				        max-width: 100%;
				    }

				    .child-fields {
				        grid-template-columns: 1fr;
				        gap: 12px;
				    }
				}

				.child-remove-wrapper {
				    display: flex;
				    justify-content: flex-end;
				    margin-top: 10px;
				}


				.child-fields {
				    display: grid;
				    grid-template-columns: 2fr 1.5fr 1.5fr auto;
				    gap: 15px;
				    width: 100%;
				    align-items: end;
				}

				.child-fields .reg-field {
				    width: 100%;
				    min-width: 0;
				    margin: 0;
				}

				.child-fields .reg-field label,
				.child-remove-field label {
				    display: block;
				    font-size: 13px;
				    margin-bottom: 6px;
				}

				.child-fields .reg-input {
				    width: 100%;
				    box-sizing: border-box;
				}

				.child-remove-field {
				    display: flex;
				    flex-direction: column;
				    justify-content: flex-end;
				    min-width: 75px;
				}

				.child-remove-btn {
				    height: 38px;
				    padding: 0 12px;
				    background: #fff1f1;
				    color: #c0392b;
				    border: 1px solid #e5aaaa;
				    border-radius: 4px;
				    font-size: 12px;
				    font-weight: 600;
				    cursor: pointer;
				}

				.child-remove-btn:hover {
				    background: #fce0e0;
				}

				@media (max-width: 768px) {
				    .child-fields {
				        grid-template-columns: 1fr;
				    }
				}
				.reg-error {
				    color: red;
				    font-size: 12px;
				    display: block;
				    margin-top: 4px;
				}





            `}</style>

            <div className="application-container">

                {/* APPLICATION STEPPER */}

                <nav className="reg-stepper" aria-label="Application steps">
                    <ol>
                        {steps.map((step) => (
                            <li
                                key={step.number}
                                className={`
                                    ${currentStep === step.number ? 'is-active' : ''}
                                    ${currentStep > step.number ? 'is-done is-clickable' : ''}
                                `}
                            >
                                <button
                                    type="button"
                                    aria-current={
                                        currentStep === step.number ? 'step' : undefined
                                    }
                                    onClick={() => {
                                        if (step.number < currentStep) {
                                            setCurrentStep(step.number);
                                            window.scrollTo({
                                                top: 0,
                                                behavior: 'smooth'
                                            });
                                        }
                                    }}
                                >
                                    <span className="reg-stepper__num">
                                        {step.number}
                                    </span>

                                    <span className="reg-stepper__txt">
                                        {step.title}
                                        <small>{step.subtitle}</small>
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </nav>

                {/* STEP 1: PERSONAL INFORMATION */}

                {currentStep === 1 && (
                    <section className="reg-step">

                        <div className="reg-step__head">
                            <p className="reg-step__count">STEP 01</p>
                            <h2>Personal Information</h2>
                        </div>

                        <section className="reg-panel">

                            <div className="reg-panel__head">
                                <h3>Applicant Details</h3>
                            </div>

                            <div className="reg-panel__body">

                                <div className="reg-grid">

                                    <div className="reg-field">

                                        <label>
                                            Applicant Full Name <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${fullNameError ? 'reg-input--error' : ''}`}
                                            name="fullName"
                                            placeholder="Enter full name"
                                            autoComplete="new-password"
                                            value={fullName}
                                            style={{ textTransform: "uppercase" }}
                                            onChange={(e) => {
                                                setFullName(e.target.value);
                                                setFullNameError('');
                                            }}
                                        />

                                        {fullNameError && (
                                            <small className="reg-error-msg">
                                                {fullNameError}
                                            </small>
                                        )}

                                    </div>
                                    <div className="reg-field">

                                        <label>
                                            Date of Birth <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="date"
                                            className={`reg-input ${dobError ? 'reg-input--error' : ''}`}
                                            name="dob"
                                            value={dob}
                                            max={new Date().toISOString().split('T')[0]}
                                            onChange={(e) => {
                                                setDob(e.target.value);
                                                setDobError('');
                                            }}
                                        />

                                        {dobError && (
                                            <small className="reg-error-msg">
                                                {dobError}
                                            </small>
                                        )}

                                    </div>

                                    <div className="reg-field">

                                        <label>
                                            Gender <span className="reg-req">*</span>
                                        </label>

                                        <select
                                            className={`reg-input ${genderError ? 'reg-input--error' : ''}`}
                                            name="gender"
                                            value={gender}
                                            onChange={(e) => {
                                                setGender(e.target.value);
                                                setGenderError('');
                                            }}
                                        >
                                            <option value="">Select Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>

                                        {genderError && (
                                            <small className="reg-error-msg">
                                                {genderError}
                                            </small>
                                        )}

                                    </div>

                                    <div className="reg-field">

                                        <label>
                                            Name of Father/ Guardian of the Applicant
                                            <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${fatherGuardianError ? 'reg-input--error' : ''}`}
                                            name="fatherguardianname"
                                            placeholder="Enter Father/ Guardian name"
                                            autoComplete="new-password"
                                            value={fatherGuardianName}
                                            style={{ textTransform: "uppercase" }}
                                            onChange={(e) => {
                                                setFatherGuardianName(e.target.value);
                                                setFatherGuardianError('');
                                            }}
                                        />

                                        {fatherGuardianError && (
                                            <small className="reg-error-msg">
                                                {fatherGuardianError}
                                            </small>
                                        )}

                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            Name of Spouse of the Applicant <span className="reg-optional">(optional)</span>
                                        </label>

                                        <input
                                            type="text"
                                            className="reg-input"
                                            name="spousename"
                                            placeholder="Enter Spouse name"
                                            autoComplete="new-password"
                                            value={spouseName}
                                            style={{ textTransform: "uppercase" }}
                                            onChange={(e) => setSpouseName(e.target.value)}
                                        />
                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            Name of Mother of the Applicant <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${motherNameError ? 'reg-input--error' : ''}`}
                                            name="mothername"
                                            placeholder="Enter Mother name"
                                            autoComplete="new-password"
                                            value={motherName}
                                            style={{ textTransform: "uppercase" }}
                                            onChange={(e) => {
                                                setMotherName(e.target.value);
                                                setMotherNameError('');
                                            }}
                                        />

                                        {motherNameError && (
                                            <small className="reg-error-msg">{motherNameError}</small>
                                        )}
                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            Category <span className="reg-req">*</span>
                                        </label>

                                        <select
                                            className={`reg-input ${categoryError ? 'reg-input--error' : ''}`}
                                            name="category"
                                            value={category}
                                            onChange={(e) => {
                                                setCategory(e.target.value);
                                                setCategoryError("");

                                                setCaste("");
                                                setCasteError("");
                                            }}
                                        >
                                            <option value="">Select Category</option>
                                            <option value="GENERAL">GENERAL</option>
                                            <option value="SC">SC</option>
                                            <option value="STP">STP</option>
                                            <option value="STH">STH</option>
                                            <option value="OBC/MOBC">OBC/MOBC</option>
                                        </select>

                                        {categoryError && (
                                            <small className="reg-error-msg">{categoryError}</small>
                                        )}
                                    </div>

                                    {category === "OBC/MOBC" && (
                                        <div className={`caste-info-panel ${caste === "OTHERS" ? "has-other-caste" : ""}`}>

                                            <div className="caste-info-header">
                                                Caste Information
                                            </div>

                                            <div className="caste-info-body">

                                                <div className="reg-field">
                                                    <label>
                                                        Caste <span className="reg-req">*</span>
                                                    </label>

                                                    <select
                                                        className={`reg-input ${casteError ? 'reg-input--error' : ''}`}
                                                        name="caste"
                                                        value={caste}
                                                        onChange={(e) => {
                                                            setCaste(e.target.value);
                                                            setCasteError("");
                                                            setOtherCaste("");
                                                            setOtherCasteError("");
                                                        }}
                                                    >
                                                        <option value="">SELECT</option>
                                                        <option value="TGL/EX-TGL">TGL/EX-TGL</option>
                                                        <option value="MORAN">MORAN</option>
                                                        <option value="MOTAK">MOTAK</option>
                                                        <option value="TAI-AHOM">TAI-AHOM</option>
                                                        <option value="CHUTIA">CHUTIA</option>
                                                        <option value="KOCH-RAJBONGSHI">KOCH-RAJBONGSHI</option>
                                                        <option value="MORIA/GORIA MORIA">MORIA/GORIA MORIA</option>
                                                        <option value="OTHERS">OTHERS</option>
                                                    </select>

                                                    {casteError && (
                                                        <small className="reg-error-msg">{casteError}</small>
                                                    )}
                                                </div>

                                                {caste === "OTHERS" && (
                                                    <div className="reg-field">
                                                        <label>
                                                            Other Caste <span className="reg-req">*</span>
                                                        </label>

                                                        <input
                                                            type="text"
                                                            className={`reg-input ${otherCasteError ? 'reg-input--error' : ''}`}
                                                            name="otherCaste"
                                                            placeholder="ENTER OTHER CASTE"
                                                            value={otherCaste}
                                                            onChange={(e) => {
                                                                setOtherCaste(e.target.value.toUpperCase());
                                                                setOtherCasteError("");
                                                            }}
                                                            autoComplete="off"
                                                        />

                                                        {otherCasteError && (
                                                            <small className="reg-error-msg">{otherCasteError}</small>
                                                        )}
                                                    </div>
                                                )}

                                            </div>
                                        </div>
                                    )}

                                    <div className="reg-field">
                                        <label>
                                            Nationality <span className="reg-req">*</span>
                                        </label>

                                        <select
                                            className={`reg-input ${nationalityError ? 'reg-input--error' : ''}`}
                                            name="nationality"
                                            value={nationality}
                                            onChange={(e) => {
                                                setNationality(e.target.value);
                                                setNationalityError('');
                                            }}
                                        >
                                            <option value="INDIAN">INDIAN</option>
                                            <option value="OTHER">OTHER</option>
                                        </select>

                                        {nationalityError && (
                                            <small className="reg-error-msg">{nationalityError}</small>
                                        )}
                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            Registration Number of Employment Exchange of Assam
                                            <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${employmentExchangeError ? 'reg-input--error' : ''}`}
                                            name="employmentExchangeNumber"
                                            placeholder="Enter Registration Number"
                                            maxLength={30}
                                            autoComplete="new-password"
                                            value={employmentExchangeNumber}
                                            onChange={(e) => {
                                                setEmploymentExchangeNumber(e.target.value);
                                                setEmploymentExchangeError('');
                                            }}
                                        />

                                        {employmentExchangeError && (
                                            <small className="reg-error-msg">{employmentExchangeError}</small>
                                        )}
                                    </div>


                                    {/* Religion */}
                                    <div className="reg-field">
                                        <label>
                                            Religion <span className="reg-req">*</span>
                                        </label>

                                        <select
                                            className={`reg-input ${religionError ? 'reg-input--error' : ''}`}
                                            name="religion"
                                            value={religion}
                                            onChange={(e) => {
                                                setReligion(e.target.value);
                                                setReligionError('');
                                                if (e.target.value !== "OTHERS") {
                                                    setOtherReligion('');
                                                    setOtherReligionError('');
                                                }
                                            }}
                                        >
                                            <option value="">Select Religion</option>
                                            <option value="HINDU">HINDU</option>
                                            <option value="MUSLIM">MUSLIM</option>
                                            <option value="SIKH">SIKH</option>
                                            <option value="CHRISTIAN">CHRISTIAN</option>
                                            <option value="JAIN">JAIN</option>
                                            <option value="OTHERS">OTHERS</option>
                                        </select>

                                        {religionError && (
                                            <small className="reg-error-msg">{religionError}</small>
                                        )}
                                    </div>

                                    {religion === "OTHERS" && (
                                        <div className="other-religion-panel">

                                            <div className="other-religion-header">
                                                Other Religion Information
                                            </div>

                                            <div className="other-religion-body">
                                                <div className="reg-field">
                                                    <label>
                                                        Other Religion <span className="reg-req">*</span>
                                                    </label>

                                                    <input
                                                        type="text"
                                                        className={`reg-input ${otherReligionError ? 'reg-input--error' : ''}`}
                                                        name="otherReligion"
                                                        placeholder="Enter Other Religion"
                                                        autoComplete="off"
                                                        value={otherReligion}
                                                        onChange={(e) => {
                                                            setOtherReligion(e.target.value);
                                                            setOtherReligionError('');
                                                        }}
                                                    />

                                                    {otherReligionError && (
                                                        <small className="reg-error-msg">
                                                            {otherReligionError}
                                                        </small>
                                                    )}
                                                </div>
                                            </div>

                                        </div>
                                    )}
									
									{/* Are you married? */}
									<div className="reg-field">
									    <label>
									        Are you married? <span className="reg-req">*</span>
									    </label>

									    <select
									        className="reg-input"
									        name="isMarried"
									        value={isMarried}
									        onChange={(e) => {
									            setIsMarried(e.target.value);

									            if (e.target.value !== "YES") {
									                setHasChildren("");
									                setChildrenDetails([
									                    {
									                        childName: "",
									                        childDob: "",
									                        childGender: ""
									                    }
									                ]);
									            }
									        }}
									    >
									        <option value="">Select</option>
									        <option value="YES">YES</option>
									        <option value="NO">NO</option>
									    </select>
										{isMarriedError && (
										    <span className="reg-error">{isMarriedError}</span>
										)}
										
									</div>

									{/* Child Details - Only if Married YES */}
									{isMarried === "YES" && (
									    <div className="children-section">

									        <div className="children-header">
									            Details of Child / Children
									        </div>

									        <div className="children-body">

									            {/* Do you have children? */}
									            <div className="children-question">
									                <label>
									                    Do you have a Child/Children?
									                    <span className="reg-req">*</span>
									                </label>

									                <select
									                    className="reg-input"
									                    value={hasChildren}
									                    onChange={(e) => {
									                        setHasChildren(e.target.value);

									                        if (e.target.value !== "YES") {
									                            setChildrenDetails([
									                                {
									                                    childName: "",
									                                    childDob: "",
									                                    childGender: ""
									                                }
									                            ]);
									                        }
									                    }}
									                >
									                    <option value="">Select</option>
									                    <option value="YES">YES</option>
									                    <option value="NO">NO</option>
									                </select>
													{hasChildrenError && (
													    <span className="reg-error">{hasChildrenError}</span>
													)}
									            </div>

									            {hasChildren === "YES" && (
									                <div className="children-list">

									                    {childrenDetails.map((child, index) => (
									                        <div className="child-card" key={index}>


															<div className="child-fields">

															    <div className="reg-field">
															        <label>Name of the Child</label>
																	<input
																	    type="text"
																	    className="reg-input"
																	    placeholder="NAME OF THE CHILD"
																	    value={child.childName}
																	    style={{ textTransform: "uppercase" }}
																	    onChange={(e) => {
																	        const updated = [...childrenDetails];
																	        updated[index].childName = e.target.value.toUpperCase();
																	        setChildrenDetails(updated);
																	    }}
																	/>
																	{childrenDetailsError[index]?.childName && (
																	    <span className="reg-error">
																	        {childrenDetailsError[index].childName}
																	    </span>
																	)}
															    </div>

															    <div className="reg-field">
															        <label>DOB of the Child</label>
															        <input
															            type="date"
															            className="reg-input"
															            value={child.childDob}
															            onChange={(e) => {
															                const updated = [...childrenDetails];
															                updated[index].childDob = e.target.value;
															                setChildrenDetails(updated);
															            }}
															        />
																	{childrenDetailsError[index]?.childDob && (
																	    <span className="reg-error">
																	        {childrenDetailsError[index].childDob}
																	    </span>
																	)}
															    </div>

															    <div className="reg-field">
															        <label>Gender of the Child</label>
															        <select
															            className="reg-input"
															            value={child.childGender}
															            onChange={(e) => {
															                const updated = [...childrenDetails];
															                updated[index].childGender = e.target.value;
															                setChildrenDetails(updated);
															            }}
															        >
															            <option value="">Select</option>
															            <option value="MALE">Male</option>
															            <option value="FEMALE">Female</option>
															            <option value="TRANSGENDER">Transgender</option>
															        </select>
																	{childrenDetailsError[index]?.childGender && (
																	    <span className="reg-error">
																	        {childrenDetailsError[index].childGender}
																	    </span>
																	)}
															    </div>

															    {index !== 0 && (
															        <div className="child-remove-field">
															            <label>&nbsp;</label>
															            <button
															                type="button"
															                className="child-remove-btn"
															                onClick={() => {
															                    setChildrenDetails(
															                        childrenDetails.filter((_, i) => i !== index)
															                    );
															                }}
															            >
															                Remove
															            </button>
															        </div>
															    )}

															</div>

									                        </div>
									                    ))}

									                    <button
									                        type="button"
									                        className="children-add-btn"
									                        onClick={() => {
									                            setChildrenDetails([
									                                ...childrenDetails,
									                                {
									                                    childName: "",
									                                    childDob: "",
									                                    childGender: ""
									                                }
									                            ]);
									                        }}
									                    >
									                        + Add Child
									                    </button>

									                </div>
									            )}

									        </div>
									    </div>
									)}






                                </div>





                            </div>


                        </section>
                        <br />



                        <br />

                        {/* ==================== PERMANENT ADDRESS INFORMATION ==================== */}

                        <section className="reg-panel">

                            <div className="reg-panel__head">
                                <h3>Permanent Address Information</h3>
                            </div>

                            <div className="reg-panel__body">

                                {/* Permanent Address Fields */}
                                <div className="reg-grid">

                                    <div className="reg-field">
                                        <label>
                                            Address 1 <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${permanentAddress1Error ? 'reg-input--error' : ''}`}
                                            name="permanentAddress1"
                                            placeholder="House no. / Building"
                                            autoComplete="off"
                                            value={permanentAddress1}
                                            style={{ textTransform: "uppercase" }}
                                            onChange={(e) => {
                                                setPermanentAddress1(e.target.value);
                                                setPermanentAddress1Error('');
                                            }}
                                        />

                                        {permanentAddress1Error && (
                                            <small className="reg-error-msg">{permanentAddress1Error}</small>
                                        )}
                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            Address 2 <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${permanentAddress2Error ? 'reg-input--error' : ''}`}
                                            name="permanentAddress2"
                                            placeholder="Street / Locality"
                                            autoComplete="off"
                                            value={permanentAddress2}
                                            style={{ textTransform: "uppercase" }}
                                            onChange={(e) => {
                                                setPermanentAddress2(e.target.value);
                                                setPermanentAddress2Error('');
                                            }}
                                        />

                                        {permanentAddress2Error && (
                                            <small className="reg-error-msg">{permanentAddress2Error}</small>
                                        )}
                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            Address 3 <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${permanentAddress3Error ? 'reg-input--error' : ''}`}
                                            name="permanentAddress3"
                                            placeholder="Landmark / Area"
                                            autoComplete="off"
                                            value={permanentAddress3}
                                            style={{ textTransform: "uppercase" }}
                                            onChange={(e) => {
                                                setPermanentAddress3(e.target.value);
                                                setPermanentAddress3Error('');
                                            }}
                                        />

                                        {permanentAddress3Error && (
                                            <small className="reg-error-msg">{permanentAddress3Error}</small>
                                        )}
                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            City / Village <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${permanentCityError ? 'reg-input--error' : ''}`}
                                            name="permanentCity"
                                            placeholder="Enter City / Village"
                                            autoComplete="off"
                                            value={permanentCity}
                                            style={{ textTransform: "uppercase" }}
                                            onChange={(e) => {
                                                setPermanentCity(e.target.value);
                                                setPermanentCityError('');
                                            }}
                                        />

                                        {permanentCityError && (
                                            <small className="reg-error-msg">{permanentCityError}</small>
                                        )}
                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            Police Station <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${permanentPoliceStationError ? 'reg-input--error' : ''}`}
                                            name="permanentPoliceStation"
                                            placeholder="Enter Police Station"
                                            autoComplete="off"
                                            value={permanentPoliceStation}
                                            style={{ textTransform: "uppercase" }}
                                            onChange={(e) => {
                                                setPermanentPoliceStation(e.target.value);
                                                setPermanentPoliceStationError('');
                                            }}
                                        />

                                        {permanentPoliceStationError && (
                                            <small className="reg-error-msg">{permanentPoliceStationError}</small>
                                        )}
                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            Pin <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="text"
                                            className={`reg-input ${permanentPinError ? 'reg-input--error' : ''}`}
                                            name="permanentPin"
                                            placeholder="6-digit PIN"
                                            maxLength="6"
                                            inputMode="numeric"
                                            autoComplete="new-password"
                                            value={permanentPin}
                                            onChange={(e) => {
                                                setPermanentPin(e.target.value.replace(/\D/g, ''));
                                                setPermanentPinError('');
                                            }}
                                        />

                                        {permanentPinError && (
                                            <small className="reg-error-msg">{permanentPinError}</small>
                                        )}
                                    </div>

                                    <div className="reg-field">
                                        <label>
                                            District <span className="reg-req">*</span>
                                        </label>

                                        <select
                                            className={`reg-input ${permanentDistrictError ? 'reg-input--error' : ''}`}
                                            name="permanentDistrict"
                                            value={permanentDistrict}
                                            onChange={(e) => {
                                                setPermanentDistrict(e.target.value);
                                                setPermanentDistrictError('');
                                            }}
                                        >
                                            <option value="">SELECT</option>
                                            <option value="BAJALI">BAJALI</option>
                                            <option value="BAKSA">BAKSA</option>
                                            <option value="BARPETA">BARPETA</option>
                                            <option value="BISWANATH">BISWANATH</option>
                                            <option value="BONGAIGAON">BONGAIGAON</option>
                                            <option value="CACHAR">CACHAR</option>
                                            <option value="CHARAIDEO">CHARAIDEO</option>
                                            <option value="CHIRANG">CHIRANG</option>
                                            <option value="DARRANG">DARRANG</option>
                                            <option value="DHEMAJI">DHEMAJI</option>
                                            <option value="DHUBRI">DHUBRI</option>
                                            <option value="DIBRUGARH">DIBRUGARH</option>
                                            <option value="DIMA HASAO">DIMA HASAO</option>
                                            <option value="GOALPARA">GOALPARA</option>
                                            <option value="GOLAGHAT">GOLAGHAT</option>
                                            <option value="HAILAKANDI">HAILAKANDI</option>
                                            <option value="HOJAI">HOJAI</option>
                                            <option value="JORHAT">JORHAT</option>
                                            <option value="KAMRUP">KAMRUP</option>
                                            <option value="KAMRUP METROPOLITAN">KAMRUP METROPOLITAN</option>
                                            <option value="KARBI ANGLONG">KARBI ANGLONG</option>
                                            <option value="KARIMGANJ">KARIMGANJ</option>
                                            <option value="KOKRAJHAR">KOKRAJHAR</option>
                                            <option value="LAKHIMPUR">LAKHIMPUR</option>
                                            <option value="MAJULI">MAJULI</option>
                                            <option value="MORIGAON">MORIGAON</option>
                                            <option value="NAGAON">NAGAON</option>
                                            <option value="NALBARI">NALBARI</option>
                                            <option value="SIVASAGAR">SIVASAGAR</option>
                                            <option value="SONITPUR">SONITPUR</option>
                                            <option value="SOUTH SALMARA-MANCACHAR">SOUTH SALMARA-MANCACHAR</option>
                                            <option value="TAMULPUR">TAMULPUR</option>
                                            <option value="TINSUKIA">TINSUKIA</option>
                                            <option value="UDALGURI">UDALGURI</option>
                                            <option value="WEST KARBI ANGLONG">WEST KARBI ANGLONG</option>
                                        </select>

                                        {permanentDistrictError && (
                                            <small className="reg-error-msg">{permanentDistrictError}</small>
                                        )}
                                    </div>

                                </div>

                                {/* Present Address Checkbox */}
								<div className="reg-address-toggle">
								    <label>
								        <input
								            type="checkbox"
								            checked={isPresentAddressDifferent}
								            onChange={(e) => {
								                const checked = e.target.checked;
								                setIsPresentAddressDifferent(checked);

								                if (!checked) {
								                    setPresentAddress1(permanentAddress1);
								                    setPresentAddress2(permanentAddress2);
								                    setPresentAddress3(permanentAddress3);
								                    setPresentCity(permanentCity);
								                    setPresentPoliceStation(permanentPoliceStation);
								                    setPresentPin(permanentPin);
								                    setPresentDistrict(permanentDistrict);
								                }
								            }}
								        />
								        <span>Present Address Not Same With Permanent Address</span>
								    </label>
								</div>
                                {/* Present Address - Conditional Display */}
                                {isPresentAddressDifferent && (

                                    <div className="reg-present-address">

                                        <h4>Present Address Information</h4>

                                        <div className="reg-grid">

                                            <div className="reg-field">
                                                <label>
                                                    Address 1 <span className="reg-req">*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    className={`reg-input ${presentAddress1Error ? 'reg-input--error' : ''}`}
                                                    name="presentAddress1"
                                                    placeholder="House no. / Building"
                                                    autoComplete="new-password"
                                                    value={presentAddress1}
                                                    style={{ textTransform: "uppercase" }}
                                                    onChange={(e) => {
                                                        setPresentAddress1(e.target.value);
                                                        setPresentAddress1Error('');
                                                    }}
                                                />

                                                {presentAddress1Error && (
                                                    <small className="reg-error-msg">{presentAddress1Error}</small>
                                                )}
                                            </div>

                                            <div className="reg-field">
                                                <label>
                                                    Address 2 <span className="reg-req">*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    className={`reg-input ${presentAddress2Error ? 'reg-input--error' : ''}`}
                                                    name="presentAddress2"
                                                    placeholder="Street / Locality"
                                                    autoComplete="new-password"
                                                    value={presentAddress2}
                                                    style={{ textTransform: "uppercase" }}
                                                    onChange={(e) => {
                                                        setPresentAddress2(e.target.value);
                                                        setPresentAddress2Error('');
                                                    }}
                                                />

                                                {presentAddress2Error && (
                                                    <small className="reg-error-msg">{presentAddress2Error}</small>
                                                )}
                                            </div>

                                            <div className="reg-field">
                                                <label>
                                                    Address 3 <span className="reg-req">*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    className={`reg-input ${presentAddress3Error ? 'reg-input--error' : ''}`}
                                                    name="presentAddress3"
                                                    placeholder="Landmark / Area"
                                                    autoComplete="new-password"
                                                    value={presentAddress3}
                                                    style={{ textTransform: "uppercase" }}
                                                    onChange={(e) => {
                                                        setPresentAddress3(e.target.value);
                                                        setPresentAddress3Error('');
                                                    }}
                                                />

                                                {presentAddress3Error && (
                                                    <small className="reg-error-msg">{presentAddress3Error}</small>
                                                )}
                                            </div>

                                            <div className="reg-field">
                                                <label>
                                                    City / Village <span className="reg-req">*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    className={`reg-input ${presentCityError ? 'reg-input--error' : ''}`}
                                                    name="presentCity"
                                                    placeholder="Enter City / Village"
                                                    autoComplete="new-password"
                                                    value={presentCity}
                                                    style={{ textTransform: "uppercase" }}
                                                    onChange={(e) => {
                                                        setPresentCity(e.target.value);
                                                        setPresentCityError('');
                                                    }}
                                                />

                                                {presentCityError && (
                                                    <small className="reg-error-msg">{presentCityError}</small>
                                                )}
                                            </div>

                                            <div className="reg-field">
                                                <label>
                                                    Police Station <span className="reg-req">*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    className={`reg-input ${presentPoliceStationError ? 'reg-input--error' : ''}`}
                                                    name="presentPoliceStation"
                                                    placeholder="Enter Police Station"
                                                    autoComplete="new-password"
                                                    value={presentPoliceStation}
                                                    style={{ textTransform: "uppercase" }}
                                                    onChange={(e) => {
                                                        setPresentPoliceStation(e.target.value);
                                                        setPresentPoliceStationError('');
                                                    }}
                                                />

                                                {presentPoliceStationError && (
                                                    <small className="reg-error-msg">{presentPoliceStationError}</small>
                                                )}
                                            </div>

                                            <div className="reg-field">
                                                <label>
                                                    Pin <span className="reg-req">*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    className={`reg-input ${presentPinError ? 'reg-input--error' : ''}`}
                                                    name="presentPin"
                                                    placeholder="6-digit PIN"
                                                    maxLength="6"
                                                    inputMode="numeric"
                                                    autoComplete="new-password"
                                                    value={presentPin}
                                                    onChange={(e) => {
                                                        setPresentPin(e.target.value.replace(/\D/g, ''));
                                                        setPresentPinError('');
                                                    }}
                                                />

                                                {presentPinError && (
                                                    <small className="reg-error-msg">{presentPinError}</small>
                                                )}
                                            </div>

                                            <div className="reg-field">
                                                <label>
                                                    District <span className="reg-req">*</span>
                                                </label>

                                                <select
                                                    className={`reg-input ${presentDistrictError ? 'reg-input--error' : ''}`}
                                                    name="presentDistrict"
                                                    value={presentDistrict}
                                                    onChange={(e) => {
                                                        setPresentDistrict(e.target.value);
                                                        setPresentDistrictError('');
                                                    }}
                                                >
                                                    <option value="">SELECT</option>
                                                    <option value="BAJALI">BAJALI</option>
                                                    <option value="BAKSA">BAKSA</option>
                                                    <option value="BARPETA">BARPETA</option>
                                                    <option value="BISWANATH">BISWANATH</option>
                                                    <option value="BONGAIGAON">BONGAIGAON</option>
                                                    <option value="CACHAR">CACHAR</option>
                                                    <option value="CHARAIDEO">CHARAIDEO</option>
                                                    <option value="CHIRANG">CHIRANG</option>
                                                    <option value="DARRANG">DARRANG</option>
                                                    <option value="DHEMAJI">DHEMAJI</option>
                                                    <option value="DHUBRI">DHUBRI</option>
                                                    <option value="DIBRUGARH">DIBRUGARH</option>
                                                    <option value="DIMA HASAO">DIMA HASAO</option>
                                                    <option value="GOALPARA">GOALPARA</option>
                                                    <option value="GOLAGHAT">GOLAGHAT</option>
                                                    <option value="HAILAKANDI">HAILAKANDI</option>
                                                    <option value="HOJAI">HOJAI</option>
                                                    <option value="JORHAT">JORHAT</option>
                                                    <option value="KAMRUP">KAMRUP</option>
                                                    <option value="KAMRUP METROPOLITAN">KAMRUP METROPOLITAN</option>
                                                    <option value="KARBI ANGLONG">KARBI ANGLONG</option>
                                                    <option value="KARIMGANJ">KARIMGANJ</option>
                                                    <option value="KOKRAJHAR">KOKRAJHAR</option>
                                                    <option value="LAKHIMPUR">LAKHIMPUR</option>
                                                    <option value="MAJULI">MAJULI</option>
                                                    <option value="MORIGAON">MORIGAON</option>
                                                    <option value="NAGAON">NAGAON</option>
                                                    <option value="NALBARI">NALBARI</option>
                                                    <option value="SIVASAGAR">SIVASAGAR</option>
                                                    <option value="SONITPUR">SONITPUR</option>
                                                    <option value="SOUTH SALMARA-MANCACHAR">SOUTH SALMARA-MANCACHAR</option>
                                                    <option value="TAMULPUR">TAMULPUR</option>
                                                    <option value="TINSUKIA">TINSUKIA</option>
                                                    <option value="UDALGURI">UDALGURI</option>
                                                    <option value="WEST KARBI ANGLONG">WEST KARBI ANGLONG</option>
                                                </select>

                                                {presentDistrictError && (
                                                    <small className="reg-error-msg">{presentDistrictError}</small>
                                                )}
                                            </div>
                                        </div>

                                    </div>

                                )}

                            </div>

                        </section>
                        {/* ==================== MARTYR'S FAMILY INFORMATION ==================== */}
                        <br />
                        <section className="reg-panel">

                            <div className="reg-panel__head">
                                <h3>Martyr's Family Information</h3>
                            </div>

                            <div className="reg-panel__body">

                                <p className="reg-tag">
                                    Assam Public Service (Preferential Appointment) Rules, 1999
                                </p>

                                <div
                                    className="reg-field"
                                    role="radiogroup"
                                    aria-required="true"
                                    aria-label="Are you a family member of martyr?"
                                >
                                    <label>
                                        Are you a family member of martyr?
                                        <span className="reg-req">*</span>
                                    </label>

                                    <div className="reg-choices">
                                        <label className="reg-choice">
                                            <input
                                                type="radio"
                                                name="martyr_family"
                                                value="YES"
                                                checked={martyrFamily === 'YES'}
                                                onChange={(e) => {
                                                    setMartyrFamily(e.target.value);
                                                    setMartyrFamilyError('');
                                                }}
                                            />
                                            <span>YES</span>
                                        </label>

                                        <label className="reg-choice">
                                            <input
                                                type="radio"
                                                name="martyr_family"
                                                value="NO"
                                                checked={martyrFamily === 'NO'}
                                                onChange={(e) => {
                                                    setMartyrFamily(e.target.value);
                                                    setMartyrFamilyError('');
                                                    setMartyrFamilyFile(null);
                                                    setMartyrFamilyFileError('');
                                                }}
                                            />
                                            <span>NO</span>
                                        </label>
                                    </div>

                                    {martyrFamilyError && (
                                        <small className="reg-error-msg">{martyrFamilyError}</small>
                                    )}
                                </div>
                                {martyrFamily === 'YES' && (
                                    <div className="reg-field">
                                        <br />
                                        <label>
                                            Upload Supporting Document (PDF)
                                            <span className="reg-req">*</span>
                                        </label>

                                        {martyrFamilyPdf && (
                                            <div className="martyr-pdf-card">

                                                <div className="martyr-pdf-icon">
                                                    <FaFilePdf />
                                                </div>

                                                <div className="martyr-pdf-info">
                                                    <div className="martyr-pdf-title">
                                                        Martyr Family Supporting Document
                                                    </div>

                                                    <div className="martyr-pdf-status">
                                                        <span className="martyr-pdf-dot"></span>
                                                        Previously Uploaded
                                                    </div>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={handleViewMartyrPdf}
                                                    className="martyr-pdf-view"
                                                >
                                                    <i className="fa fa-eye"></i>
                                                    View PDF
                                                </button>

                                            </div>
                                        )}

                                        <div className="martyr-upload-box">

                                            <input
                                                type="file"
                                                accept=".pdf,application/pdf"
                                                onChange={(e) => {

                                                    const file = e.target.files[0];

                                                    if (file && file.type !== 'application/pdf') {
                                                        setMartyrFamilyFile(null);
                                                        setMartyrFamilyFileError('Only PDF files are allowed.');
                                                        e.target.value = '';
                                                        return;
                                                    }

                                                    setMartyrFamilyFile(file || null);
                                                    setMartyrFamilyFileError('');

                                                }}
                                            />

                                            <small className="martyr-upload-hint">
                                                {martyrFamilyPdf
                                                    ? 'Choose a new PDF if you want to replace the existing document.'
                                                    : 'Upload your supporting document in PDF format.'}
                                            </small>

                                        </div>

                                        {martyrFamilyFileError && (
                                            <small className="reg-error-msg">
                                                {martyrFamilyFileError}
                                            </small>
                                        )}

                                    </div>
                                )}
                            </div>

                        </section>
                        <br />
                        <section className="reg-panel">

                            <div className="reg-panel__head">
                                <h3>Additional Applicant Information</h3>
                            </div>

                            <div className="reg-panel__body">

                                <div className="reg-grid">



                                    {/* Divyang */}

                                    {/* Divyang */}
                                    <div className="reg-field">
                                        <label>
                                            Are You Divyang (Persons with Disability)?
                                            <span className="reg-req">*</span>
                                        </label>

                                        <select
                                            className={`reg-input ${divyangError ? 'reg-input--error' : ''}`}
                                            name="divyang"
                                            value={divyang}
                                            onChange={(e) => {
                                                setDivyang(e.target.value);
                                                setDivyangError('');

												if (e.target.value !== "YES") {

												    setPercentageOfDisability('');
												    setDivyangType('');
												    setDivyangIdCardNo('');
												    setDivyangIssuingDistrict('');

												    setPercentageError('');
												    setDivyangTypeError('');
												    setDivyangIdCardNoError('');
												    setDivyangIssuingDistrictError('');

												}
                                            }}
                                        >
                                            <option value="">Select</option>
                                            <option value="YES">YES</option>
                                            <option value="NO">NO</option>
                                        </select>

                                        {divyangError && (
                                            <small className="reg-error-msg">{divyangError}</small>
                                        )}
                                    </div>

                                    {/* Divyang Additional Information */}
                                    {divyang === "YES" && (
                                        <div className="reg-sub-panel">

                                            <div className="reg-sub-panel__head">
                                                <h4>Disability Information</h4>
                                            </div>

                                            <div className="reg-sub-panel__body">
                                                <div className="reg-grid">

                                                    {/* Percentage of Disability */}
                                                    <div className="reg-field">
                                                        <label>
                                                            Percentage of Disability
                                                            <span className="reg-req">*</span>
                                                        </label>

                                                        <input
                                                            type="number"
                                                            className={`reg-input ${percentageError ? 'reg-input--error' : ''}`}
                                                            name="percentageOfDisability"
                                                            placeholder="Enter percentage"
                                                            min="1"
                                                            max="100"
                                                            value={percentageOfDisability}
                                                            onChange={(e) => {
                                                                setPercentageOfDisability(e.target.value);
                                                                setPercentageError('');
                                                            }}
                                                        />

                                                        {percentageError && (
                                                            <small className="reg-error-msg">{percentageError}</small>
                                                        )}
                                                    </div>

                                                    {/* Divyang Type */}
                                                    <div className="reg-field reg-divyang-type">
                                                        <label>
                                                            Divyang Type (Persons with Disability)
                                                            <span className="reg-req">*</span>
                                                        </label>

                                                        <select
                                                            className={`reg-input reg-divyang-select ${divyangTypeError ? 'reg-input--error' : ''}`}
                                                            name="divyangType"
                                                            value={divyangType}
                                                            onChange={(e) => {
                                                                setDivyangType(e.target.value);
                                                                setDivyangTypeError('');
                                                            }}
                                                        >
                                                            <option value="">Select Divyang Type</option>
                                                            <option value="BLINDNESS AND LOW VISION">(A) BLINDNESS AND LOW VISION</option>
                                                            <option value="DEAF AND HARD OF HEARING">(B) DEAF AND HARD OF HEARING</option>
                                                            <option value="LOCOMOTORS DISABILITY INCLUDING CEREBRAL PALSY, LEPROSY CURED, DWARFISM, ACID ATTACK VICTIMS AND MUSCULAR DYSTROPHY">(C) LOCOMOTORS DISABILITY INCLUDING CEREBRAL PALSY, LEPROSY CURED, DWARFISM, ACID ATTACK VICTIMS AND MUSCULAR DYSTROPHY</option>
                                                            <option value="AUTISM, INTELLECTUAL DISABILITY, SPECIFIC LEARNING DISABILITY AND MENTAL ILLNESS">(D) AUTISM, INTELLECTUAL DISABILITY, SPECIFIC LEARNING DISABILITY AND MENTAL ILLNESS</option>
                                                            <option value="MULTIPLE DISABILITIES FROM AMONGST PERSONS UNDER CLAUSES (A) TO (D) INCLUDING DEAF-BLINDNESS OR ANY OTHER COMBINATION">(E) MULTIPLE DISABILITIES FROM AMONGST PERSONS UNDER CLAUSES (A) TO (D) INCLUDING DEAF-BLINDNESS OR ANY OTHER COMBINATION</option>
                                                        </select>

                                                        {divyangTypeError && (
                                                            <small className="reg-error-msg">{divyangTypeError}</small>
                                                        )}
                                                    </div>

                                                    {/* Divyang ID Card Number */}
                                                    <div className="reg-field">
                                                        <label>
                                                            Divyang ID Card No. issued by Govt. authority
                                                            <span className="reg-req">*</span>
                                                        </label>

                                                        <input
                                                            type="text"
                                                            className={`reg-input ${divyangIdCardNoError ? 'reg-input--error' : ''}`}
                                                            name="divyangIdCardNo"
                                                            placeholder="Enter Divyang ID Card Number"
                                                            value={divyangIdCardNo}
                                                            onChange={(e) => {
                                                                setDivyangIdCardNo(e.target.value);
                                                                setDivyangIdCardNoError('');
                                                            }}
                                                        />

                                                        {divyangIdCardNoError && (
                                                            <small className="reg-error-msg">{divyangIdCardNoError}</small>
                                                        )}
                                                    </div>

                                                    {/* Divyang ID Card Issuing District */}
                                                    <div className="reg-field">
                                                        <label>
                                                            Divyang ID Card Issuing District
                                                            <span className="reg-req">*</span>
                                                        </label>

                                                        <input
                                                            type="text"
                                                            className={`reg-input ${divyangIssuingDistrictError ? 'reg-input--error' : ''}`}
                                                            name="divyangIssuingDistrict"
                                                            placeholder="Enter Issuing District"
                                                            value={divyangIssuingDistrict}
                                                            onChange={(e) => {
                                                                setDivyangIssuingDistrict(e.target.value);
                                                                setDivyangIssuingDistrictError('');
                                                            }}
                                                        />

                                                        {divyangIssuingDistrictError && (
                                                            <small className="reg-error-msg">{divyangIssuingDistrictError}</small>
                                                        )}
                                                    </div>

                                                </div>
                                            </div>

                                        </div>
                                    )}

                                    {/* Ex-Serviceman */}
                                    <div className="reg-field">
                                        <label>
                                            Ex-Serviceman
                                            <span className="reg-req">*</span>
                                        </label>

                                        <select
                                            className={`reg-input ${exServicemanError ? 'reg-input--error' : ''}`}
                                            name="exServiceman"
                                            value={exServiceman}
                                            onChange={(e) => {
                                                setExServiceman(e.target.value);
                                                setExServicemanError('');

                                                if (e.target.value !== "YES") {
                                                    setExServicemanIdCardNo('');
                                                    setExServicemanIssuingDistrict('');
                                                    setExServicemanIdCardNoError('');
                                                    setExServicemanIssuingDistrictError('');
                                                }
                                            }}
                                        >
                                            <option value="">Select</option>
                                            <option value="YES">YES</option>
                                            <option value="NO">NO</option>
                                        </select>

                                        {exServicemanError && (
                                            <small className="reg-error-msg">{exServicemanError}</small>
                                        )}
                                    </div>

                                    {/* Existing row containing Ex-Serviceman and other fields */}
                                    <div className="reg-row">

                                        <div className="reg-field">
                                            {/* Your existing Ex-Serviceman dropdown */}
                                        </div>

                                        {/* Other existing fields in this row */}

                                    </div>

                                    {/* Full-width panel below the row */}

                                    {exServiceman === "YES" && (
                                        <div className="caste-sub-panel has-other-caste">

                                            <div className="caste-sub-header">
                                                Ex-Serviceman Information
                                            </div>

                                            <div className="caste-sub-body">

                                                <div className="reg-field">
                                                    <label>
                                                        Ex-Serviceman ID Card No. issued by Zila Sainik Board
                                                        <span className="reg-req">*</span>
                                                    </label>

                                                    <input
                                                        type="text"
                                                        className={`reg-input ${exServicemanIdCardNoError ? 'reg-input--error' : ''}`}
                                                        name="exServicemanIdCardNo"
                                                        placeholder="Enter Ex-Serviceman ID Card No."
                                                        value={exServicemanIdCardNo}
                                                        onChange={(e) => {
                                                            setExServicemanIdCardNo(e.target.value);
                                                            setExServicemanIdCardNoError('');
                                                        }}
                                                    />

                                                    {exServicemanIdCardNoError && (
                                                        <small className="reg-error-msg">
                                                            {exServicemanIdCardNoError}
                                                        </small>
                                                    )}
                                                </div>

                                                <div className="reg-field">
                                                    <label>
                                                        Ex-Serviceman ID Card issuing District
                                                        <span className="reg-req">*</span>
                                                    </label>

                                                    <input
                                                        type="text"
                                                        className={`reg-input ${exServicemanIssuingDistrictError ? 'reg-input--error' : ''}`}
                                                        name="exServicemanIssuingDistrict"
                                                        placeholder="Enter District"
                                                        value={exServicemanIssuingDistrict}
                                                        onChange={(e) => {
                                                            setExServicemanIssuingDistrict(e.target.value);
                                                            setExServicemanIssuingDistrictError('');
                                                        }}
                                                    />

                                                    {exServicemanIssuingDistrictError && (
                                                        <small className="reg-error-msg">
                                                            {exServicemanIssuingDistrictError}
                                                        </small>
                                                    )}
                                                </div>

                                            </div>
                                        </div>
                                    )}





                                </div>





                            </div>


                        </section>
                        <br />

                        {/* ==================== CONTACT INFORMATION ==================== */}

                        <section className="reg-panel">

                            <div className="reg-panel__head">
                                <h3>Contact Information</h3>
                            </div>

                            <div className="reg-panel__body">

                                <div className="reg-grid">

                                    {/* Mobile Number */}
                                    <div className="reg-field">

                                        <label>
                                            Mobile Number <span className="reg-req">*</span>
                                        </label>

                                        <div className="reg-mobile-input">
                                            <span className="reg-mobile-prefix">+91</span>

                                            <input
                                                type="tel"
                                                className={`reg-input ${mobileNumberError ? 'reg-input--error' : ''}`}
                                                name="mobileNumber"
                                                placeholder="10-digit number"
                                                maxLength="10"
                                                inputMode="numeric"
                                                autoComplete="new-password"
                                                value={mobileNumber}
                                                onChange={(e) => {
                                                    setMobileNumber(e.target.value.replace(/\D/g, ''));
                                                    setMobileNumberError('');
                                                }}
                                            />
                                        </div>

                                        {mobileNumberError && (
                                            <small className="reg-error-msg">{mobileNumberError}</small>
                                        )}

                                        <small className="reg-field-hint">
                                            Keep this number active. It is used for all communication.
                                        </small>

                                    </div>

                                    {/* Email ID */}
                                    <div className="reg-field">
                                        <label>
                                            Email Id <span className="reg-req">*</span>
                                        </label>

                                        <input
                                            type="email"
                                            className={`reg-input ${emailError ? 'reg-input--error' : ''}`}
                                            name="email"
                                            placeholder="name@example.com"
                                            autoComplete="new-password"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                setEmailError('');
                                            }}
                                        />

                                        {emailError && (
                                            <small className="reg-error-msg">{emailError}</small>
                                        )}
                                    </div>

                                </div>

                            </div>

                        </section>





                        {showStep1Errors && (
                            <div className="reg-validation-summary">

                                <div className="reg-validation-summary__header">
                                    <span className="reg-validation-summary__icon">!</span>

                                    <div>
                                        <h4>Please correct the following errors</h4>
                                        <p>
                                            {step1ErrorList.length} validation error(s) found.
                                            Please check the fields below.
                                        </p>
                                    </div>
                                </div>

                                <ul className="reg-validation-summary__list">
                                    {step1ErrorList.map((error, index) => (
                                        <li key={index}>
                                            <strong>{error.field}:</strong> {error.message}
                                        </li>
                                    ))}
                                </ul>

                            </div>
                        )}



                        <div className="reg-stepnav">

                            <p className="reg-stepnav__note">
                                Please provide your personal information.
                            </p>

                            <div className="reg-stepnav__end">
                                <button
                                    type="button"
                                    className="reg-btn reg-btn--primary"
                                    onClick={handleNext}
                                >
                                    Next →
                                </button>
                            </div>

                        </div>



                    </section>


                )}

                {/* STEP 2: Post & Education Qualification */}

                {currentStep === 2 && (
                    <section className="reg-step">

                        <div className="reg-step__head">
                            <p className="reg-step__count">STEP 02</p>
                            <h2>Examination &amp; Qualification</h2>
                        </div>

                        <section className="reg-panel">

                            <div className="reg-panel__head">
                                <h3>Type of Posts / Category of Posts</h3>
                            </div>

                            <div className="reg-panel__body">
                                <div className="pt">
                                    <table className="pt__table">
                                        <colgroup>
                                            <col className="pt__col-cat" />
                                            <col />
                                            <col className="pt__col-ans" />
                                        </colgroup>

                                        <thead>
                                            <tr>
                                                <th>Category of Written Examination</th>
                                                <th>Minimum Qualification Required</th>
                                                <th>Eligible?</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {POST_CATEGORIES.map((group) =>
                                                group.posts.map((post, i) => {
                                                    const value = postAnswers[post.key];
                                                    const isYes = value.toLowerCase() === "yes";
                                                    const order = "ABCDEFG".indexOf(post.key);

                                                    return (
                                                        <tr
                                                            key={post.key}
                                                            style={{ "--i": order }}
                                                            className={`pt__row pt-tone--${group.tone}${isYes ? " is-yes" : ""}${i === 0 ? " is-first" : ""}`}
                                                        >
                                                            {i === 0 && (
                                                                <th scope="rowgroup" rowSpan={group.posts.length} className={`pt__cat pt-tone--${group.tone}`}>
                                                                    <span>{group.category}</span>
                                                                    {group.sub && <small>{group.sub}</small>}
                                                                </th>
                                                            )}

                                                            <td className="pt__qual">
                                                                <span className="pt__key">{post.key}</span>
                                                                <span className="pt__text">
                                                                    {post.label}
                                                                    <abbr className="pt__req" title="Required">*</abbr>
                                                                </span>
                                                            </td>

                                                            <td className="pt__ans">
                                                                <div className="pt__seg" data-value={value.toLowerCase()} role="radiogroup" aria-label={`Option ${post.key}`}>
                                                                    {["yes", "no"].map((val) => (
                                                                        <label key={val} className="pt__opt">
                                                                            <input
                                                                                type="radio"
                                                                                name={`post-${post.key}`}
                                                                                checked={value.toLowerCase() === val}
                                                                                onChange={() => handlePostChange(post.key, val.toUpperCase())}
                                                                            />
                                                                            <span>{val === "yes" ? "Yes" : "No"}</span>
                                                                        </label>
                                                                    ))}
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>



                        </section>

                        < br />
                        <section className="reg-panel">

                            <div className="reg-panel__head">
                                <h3>Qualification Details</h3>
                            </div>

                            <div className="reg-panel__body">
                                <p className="qd__title">All degrees must be acquired from recognized University / Board</p>
                                <p className="qd__note">
                                    Please enter % of marks by calculating from GPA/CGPA formula, if marks are provided in the marks sheet as GPA/CGPA.
                                </p>

                                <div className="qd">
                                    <table className="qd__table">
                                        <thead>
                                            <tr>
                                                <th className="qd__sticky">Educational Qualification</th>
                                                <th>Stream</th>
                                                <th>Marks Obtained</th>
                                                <th>Total Marks</th>
                                                <th>% of Marks</th>
                                                <th>Year of Passing</th>
                                                <th>Roll No.</th>
                                                <th>Name of School / Institute</th>
                                                <th>Name of Board / University</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {QUAL_ROWS.map((row, idx) => {
                                                const d = qualData[row.id];
                                                const filled = d.marks || d.total || d.roll || d.school;

                                                return (
                                                    <tr
                                                        key={row.id}
                                                        style={{ "--i": idx }}
                                                        className={`qd__row qd-tone--${row.tone}${filled ? " is-filled" : ""}`}
                                                    >
                                                        <th scope="row" className="qd__sticky qd__label">
                                                            <span className="qd__dot" />
                                                            {row.label}
                                                        </th>

                                                        <td>
                                                            {row.stream.type === "select" && (
                                                                <>
                                                                    <select
                                                                        className={`qd__input ${qualErrors[row.id]?.stream ? "qd__input--error" : ""}`}
                                                                        value={d.stream}
                                                                        onChange={(e) => handleQualChange(row.id, "stream", e.target.value)}
                                                                    >
                                                                        <option value="">Select</option>
                                                                        {row.stream.options.map((o) => (
                                                                            <option key={o} value={o}>{o}</option>
                                                                        ))}
                                                                    </select>

                                                                    {qualErrors[row.id]?.stream && (
                                                                        <div className="qd__error">
                                                                            {qualErrors[row.id].stream}
                                                                        </div>
                                                                    )}
                                                                </>
                                                            )}

                                                            {row.stream.type === "text" && (
                                                                <>
                                                                    <input
                                                                        type="text"
                                                                        className={`qd__input ${qualErrors[row.id]?.stream ? "qd__input--error" : ""}`}
                                                                        placeholder="Qualification"
                                                                        value={d.stream}
                                                                        onChange={(e) => handleQualChange(row.id, "stream", e.target.value)}
                                                                    />

                                                                    {qualErrors[row.id]?.stream && (
                                                                        <div className="qd__error">
                                                                            {qualErrors[row.id].stream}
                                                                        </div>
                                                                    )}
                                                                </>
                                                            )}

                                                            {row.stream.type === "none" && (
                                                                <span className="qd__na">—</span>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <input
                                                                type="number"
                                                                min="0"
                                                                className={`qd__input ${qualErrors[row.id]?.marks ? "qd__input--error" : ""}`}
                                                                value={d.marks}
                                                                onChange={(e) => handleQualChange(row.id, "marks", e.target.value)}
                                                            />
                                                            {qualErrors[row.id]?.marks && (
                                                                <div className="qd__error">{qualErrors[row.id].marks}</div>
                                                            )}
                                                        </td>

                                                        <td>
                                                            <input
                                                                type="number"
                                                                min="0"
                                                                className={`qd__input ${qualErrors[row.id]?.total ? "qd__input--error" : ""}`}
                                                                value={d.total}
                                                                onChange={(e) => handleQualChange(row.id, "total", e.target.value)}
                                                            />
                                                            {qualErrors[row.id]?.total && (
                                                                <div className="qd__error">{qualErrors[row.id].total}</div>
                                                            )}
                                                        </td>

                                                        <td>
                                                            <input
                                                                type="text"
                                                                className="qd__input qd__input--ro"
                                                                value={calcPercent(d.marks, d.total)}
                                                                readOnly
                                                                tabIndex={-1}
                                                            />
                                                        </td>

                                                        <td>
                                                            <input
                                                                type="text"
                                                                inputMode="numeric"
                                                                maxLength={4}
                                                                placeholder="YYYY"
                                                                className={`qd__input ${qualErrors[row.id]?.year ? "qd__input--error" : ""}`}
                                                                value={d.year}
                                                                onChange={(e) => handleQualChange(row.id, "year", e.target.value.replace(/\D/g, ""))}
                                                            />
                                                            {qualErrors[row.id]?.year && (
                                                                <div className="qd__error">{qualErrors[row.id].year}</div>
                                                            )}
                                                        </td>

                                                        <td>
                                                            <div className="qd__roll-format">
                                                                <label>
                                                                    <input
                                                                        type="radio"
                                                                        name={`rollFormat-${row.id}`}
                                                                        value="FORMAT-1"
                                                                        checked={d.rollFormat === "FORMAT-1"}
                                                                        onChange={() => {
                                                                            handleQualChange(row.id, "rollFormat", "FORMAT-1");
                                                                            handleQualChange(row.id, "rollNumber", "");
                                                                        }}
                                                                    />
                                                                    Format-1 (AHSEC etc.)
                                                                </label>

                                                                <label>
                                                                    <input
                                                                        type="radio"
                                                                        name={`rollFormat-${row.id}`}
                                                                        value="FORMAT-2"
                                                                        checked={d.rollFormat === "FORMAT-2"}
                                                                        onChange={() => {
                                                                            handleQualChange(row.id, "rollFormat", "FORMAT-2");
                                                                            handleQualChange(row.id, "roll", "");
                                                                            handleQualChange(row.id, "no", "");
                                                                        }}
                                                                    />
                                                                    Format-2
                                                                </label>
                                                            </div>

                                                            {d.rollFormat === "FORMAT-1" && (
                                                                <div className="qd__roll-inputs">
                                                                    <input
                                                                        type="text"
                                                                        className="qd__input"
                                                                        placeholder="Roll"
                                                                        value={d.roll}
                                                                        onChange={(e) =>
                                                                            handleQualChange(row.id, "roll", e.target.value)
                                                                        }
                                                                    />

                                                                    <input
                                                                        type="text"
                                                                        className="qd__input"
                                                                        placeholder="No"
                                                                        value={d.no}
                                                                        onChange={(e) =>
                                                                            handleQualChange(row.id, "no", e.target.value)
                                                                        }
                                                                    />
                                                                </div>
                                                            )}

                                                            {d.rollFormat === "FORMAT-2" && (
                                                                <input
                                                                    type="text"
                                                                    className="qd__input"
                                                                    placeholder="Roll No"
                                                                    value={d.rollNumber}
                                                                    onChange={(e) =>
                                                                        handleQualChange(row.id, "rollNumber", e.target.value)
                                                                    }
                                                                />
                                                            )}
                                                            {qualErrors[row.id]?.roll && (
                                                                <div className="qd__error">
                                                                    {qualErrors[row.id].roll}
                                                                </div>
                                                            )}
                                                        </td>

                                                        <td>
                                                            <input
                                                                type="text"
                                                                className={`qd__input ${qualErrors[row.id]?.school ? "qd__input--error" : ""}`}
                                                                value={d.school}
                                                                onChange={(e) => handleQualChange(row.id, "school", e.target.value)}
                                                            />
                                                            {qualErrors[row.id]?.school && (
                                                                <div className="qd__error">{qualErrors[row.id].school}</div>
                                                            )}
                                                        </td>

                                                        <td>
                                                            <input
                                                                type="text"
                                                                className={`qd__input ${qualErrors[row.id]?.board ? "qd__input--error" : ""}`}
                                                                value={d.board}
                                                                onChange={(e) => handleQualChange(row.id, "board", e.target.value)}
                                                            />
                                                            {qualErrors[row.id]?.board && (
                                                                <div className="qd__error">{qualErrors[row.id].board}</div>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                        </section>

                        <div className="reg-stepnav">
                            <button type="button" className="reg-btn" onClick={handleBack}>
                                ← Back
                            </button>
                            <div className="reg-stepnav__end">
                                <button
                                    type="button"
                                    className="reg-btn reg-btn--primary"
                                    onClick={handleNext}
                                >
                                    Next →
                                </button>
                            </div>
                        </div>

                    </section>
                )}

                {/* STEP 3: UPLOAD & DECLARATION */}

                {currentStep === 3 && (
                    <section className="reg-step">

                        <div className="reg-step__head">
                            <p className="reg-step__count">STEP 03</p>
                            <h2>Upload Documents &amp; Declaration</h2>
                        </div>

                        <section className="reg-panel document-panel">

                            <div className="reg-panel__head">
                                <h3>Photo & Signature Upload</h3>
                                <span className="document-required">Required Documents</span>
                            </div>

                            <div className="reg-panel__body">

                                <div className="document-intro">
                                    <i className="fa fa-info-circle"></i>
                                    Please upload your recent photograph and signature according to the specifications below.
                                </div>

                                <div className="document-upload-grid">

                                    {/* PHOTOGRAPH */}

                                    <div className="document-card">

                                        <div className="document-card__header">
                                            <div className="document-card__icon photo-icon">
                                                <FaCamera />
                                            </div>

                                            <div>
                                                <h4>Photograph</h4>
                                                <p>Upload your recent passport-size photo</p>
                                            </div>
                                        </div>

                                        <div className="document-instructions">
                                            <div><i className="fa fa-check-circle"></i> Maximum size: 35 KB</div>
                                            <div><i className="fa fa-check-circle"></i> Width: 150–220 pixels</div>
                                            <div><i className="fa fa-check-circle"></i> Height: 250–320 pixels</div>
                                            <div><i className="fa fa-check-circle"></i> Format: JPG / PNG</div>
                                        </div>

                                        <div className="document-preview">

                                            {photoPreview ? (
                                                <img src={photoPreview} alt="Photograph preview" />
                                            ) : (
                                                <div className="document-placeholder">
                                                    <i className="fa fa-user"></i>
                                                    <span>Photo Preview</span>
                                                </div>
                                            )}

                                        </div>

                                        <label className="document-upload-btn">
                                            <i className="fa fa-cloud-upload"></i>
                                            {photoPreview ? 'Change Photograph' : 'Upload Photograph'}

                                            <input
                                                type="file"
                                                accept="image/jpeg,image/png"
                                                hidden
                                                onChange={(e) => {
                                                    handleDocumentUpload(e.target.files[0], 'photo');
                                                    e.target.value = '';
                                                }}
                                            />
                                        </label>


                                        {photoVerifyMessage && (
                                            <div className={photoVerified ? 'photo-verify-success' : 'photo-verify-error'}>
                                                <i className={`fa ${photoVerified ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
                                                {photoVerifyMessage}
                                            </div>
                                        )}

                                        {photoFile && (
                                            <button
                                                type="button"
                                                className={`photo-verify-btn ${photoVerified ? 'photo-verified' : ''}`}
                                                onClick={handleVerifyPhoto}
                                                disabled={photoVerifying || photoVerified}
                                            >
                                                {photoVerifying
                                                    ? 'Verifying Photo...'
                                                    : photoVerified
                                                        ? '✓ Photo Verified'
                                                        : 'Verify Photo'}
                                            </button>
                                        )}

                                        {photoError && (
                                            <div className="document-error">
                                                <i className="fa fa-exclamation-circle"></i>
                                                {photoError}
                                            </div>
                                        )}

                                    </div>


                                    {/* SIGNATURE */}

                                    <div className="document-card">

                                        <div className="document-card__header">
                                            <div className="document-card__icon signature-icon">
                                                <FaSignature />
                                            </div>

                                            <div>
                                                <h4>Signature</h4>
                                                <p>Upload your scanned signature</p>
                                            </div>
                                        </div>

                                        <div className="document-instructions">
                                            <div><i className="fa fa-check-circle"></i> Maximum size: 30 KB</div>
                                            <div><i className="fa fa-check-circle"></i> Width: 150–220 pixels</div>
                                            <div><i className="fa fa-check-circle"></i> Height: 100–180 pixels</div>
                                            <div><i className="fa fa-check-circle"></i> Format: JPG / PNG</div>
                                        </div>

                                        <div className="document-preview signature-preview">

                                            {signaturePreview ? (
                                                <img src={signaturePreview} alt="Signature preview" />
                                            ) : (
                                                <div className="document-placeholder">
                                                    <i className="fa fa-pencil"></i>
                                                    <span>Signature Preview</span>
                                                </div>
                                            )}

                                        </div>

                                        <label className="document-upload-btn">
                                            <i className="fa fa-cloud-upload"></i>
                                            {signaturePreview ? 'Change Signature' : 'Upload Signature'}

                                            <input
                                                type="file"
                                                accept="image/jpeg,image/png"
                                                hidden
                                                onChange={(e) => {
                                                    handleDocumentUpload(e.target.files[0], 'signature');
                                                    e.target.value = '';
                                                }}
                                            />
                                        </label>

                                        {signatureFile && (
                                            <div className="document-selected">
                                                <i className="fa fa-check-circle"></i>
                                                {signatureFile.name}

                                                <button type="button" onClick={() => removeDocument('signature')}>
                                                    Remove
                                                </button>
                                            </div>
                                        )}

                                        {signatureError && (
                                            <div className="document-error">
                                                <i className="fa fa-exclamation-circle"></i>
                                                {signatureError}
                                            </div>
                                        )}

                                    </div>

                                </div>

                                <div className="document-submit-area">
                                    <button
                                        type="button"
                                        className="document-submit-btn"
                                        onClick={handleUploadPhotoSignature}
                                        disabled={
                                            (!photoFile && !photoBase64) ||
                                            (!signatureFile && !signatureBase64) ||
                                            (!photoVerified && !photoBase64) ||
                                            photoVerifying ||
                                            photoSignatureUploading
                                        }
                                    >
                                        {photoSignatureUploading
                                            ? 'Uploading...'
                                            : 'Upload Photograph & Signature'}

                                        {!photoSignatureUploading && (
                                            <i className="fa fa-cloud-upload"></i>
                                        )}
                                    </button>

                                    {photoSignatureMessage && (
                                        <div className={photoSignatureSuccess
                                            ? 'photo-verify-success'
                                            : 'photo-verify-error'
                                        }>
                                            <i className={`fa ${photoSignatureSuccess
                                                ? 'fa-check-circle'
                                                : 'fa-exclamation-circle'
                                                }`}></i>
                                            {photoSignatureMessage}
                                        </div>
                                    )}
                                </div>

                                <div className="document-bottom-note">
                                    <i className="fa fa-shield"></i>
                                    Ensure that both uploaded images are clear and readable before proceeding.
                                </div>

                            </div>
                        </section>

                        <div className="reg-stepnav">

                            <button
                                type="button"
                                className="reg-btn"
                                onClick={handleBack}
                            >
                                ← Back
                            </button>

                        </div>

                    </section>
                )}



            </div>

            {showAlert && (
                <div className={`custom-alert custom-alert--${alertType}`} role="alert">

                    <div className="custom-alert__icon">
                        {alertType === 'success' ? '✓' : '!'}
                    </div>

                    <div className="custom-alert__content">
                        <strong>
                            {alertType === 'success' ? 'Success!' : 'Error!'}
                        </strong>

                        <span>{alertMessage}</span>
                    </div>

                    <button
                        type="button"
                        className="custom-alert__close"
                        onClick={() => {
                            setShowAlert(false);
                            setAlertMessage('');
                            setAlertType('');
                        }}
                        aria-label="Close alert"
                    >
                        ×
                    </button>

                </div>
            )}
        </>
    );
}

export default Application;
