"use client";
import { useState } from "react";
import { ChevronDoubleRightIcon, DocumentArrowDownIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { Fade, Slide, Zoom } from "react-awesome-reveal";
import { BiFile } from "react-icons/bi";

const docData = [
    {
        id: "WhitePaper",
        image: "/img/whitepaper.jpg",
        description: "General Docs About Protocol",
        price: 1.0,
        update: "05/10/24",
    },
    {
        id: "Guide",
        image: "/img/guide.jpg",
        description: "Implementation Guide",
        price: 1.0,
        update: "11/07/23",
    },
];

const smallNftData = [
    {
        id: "Hashima API",
        image: "/img/api.jpg",
        description: "General Doc About Protocol",
        update: "05/10/24",
    },
    {
        id: "Protocol FAQs",
        image: "/img/faqs.jpg",
        description: "General Doc About Protocol",
        update: "05/10/24",
    },
    {
        id: "Community",
        image: "/img/community.jpg",
        description: "General Doc About Protocol",
        update: "05/10/24",
    },
];

export default function Documentation() {
    const [showModal, setShowModal] = useState(false);

    const openModal = () => {
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
    };

    const handleOutsideClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.target === e.currentTarget) {
            closeModal();
        }
    };

    return (
        <div className="container mx-auto px-4 py-24" id="documentation">
            <Fade triggerOnce>
                <div className="inline-flex font-orbitron items-center bg-orange-100 rounded-full px-3 py-1 text-sm font-medium text-orange-800 mb-4">
                    <BiFile className="mr-2 w-6" /> Info & Docs
                </div>
            </Fade>
            <Slide triggerOnce direction="left">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 max-w-2xl font-orbitron">
                    Protocol <span className="text-orange-600">Documentation.</span>
                </h1>
            </Slide>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Zoom triggerOnce cascade>
                    {docData.map((doc, index) => (
                        <div key={index} className="flex flex-col min-h-full">
                            <div className="relative overflow-hidden rounded-3xl shadow-lg flex-grow">
                                <Image
                                    src={doc.image}
                                    alt={`NFT music #${doc.id}`}
                                    width={600}
                                    height={600}
                                    className="w-full md:h-96 object-cover"
                                />
                                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 text-sm font-medium">
                                    {doc.description}
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <h2 className="text-white text-2xl font-bold font-orbitron">{doc.id}</h2>
                                        </div>
                                        <div className="text-white text-sm">Last Update {doc.update}</div>
                                    </div>
                                </div>
                                {doc.id === "WhitePaper" && (
                                    <div className="absolute bottom-14 left-6 right-6">
                                        <button
                                            className="bg-white rounded-full p-4 hover:bg-opacity-80 transition-colors"
                                            onClick={openModal}
                                        >
                                            <DocumentArrowDownIcon className="w-6 h-6 text-orange-600" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </Zoom>

                <div className="space-y-4 md:space-y-0 md:grid md:grid-rows-3 md:gap-4">
                    <Zoom triggerOnce cascade>
                        {smallNftData.map((doc, index) => (
                            <div key={index} className="flex items-center space-x-4 bg-white rounded-lg shadow-lg p-4">
                                <Image
                                    src={doc.image}
                                    alt={`NFT music #${doc.id}`}
                                    width={100}
                                    height={200}
                                    className="rounded-lg bg-cover"
                                />
                                <div className="flex-grow">
                                    <h3 className="font-bold font-orbitron">{doc.id}</h3>
                                    <p className="text-xs">{doc.description}</p>
                                    <div className="text-gray-500 text-xs">{doc.update}</div>
                                </div>
                                <button className="bg-gray-100 rounded-full p-2 hover:bg-gray-200 transition-colors">
                                    <ChevronDoubleRightIcon className="w-5 h-5 text-orange-600" />
                                </button>
                            </div>
                        ))}
                    </Zoom>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div
                    id="modal-overlay"
                    className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
                    onClick={handleOutsideClick}
                >
                    <Zoom triggerOnce>
                        <div className="bg-white p-8 rounded-lg shadow-lg relative max-w-lg w-full">
                            {/* Close button */}
                            <button className="absolute top-4 right-4 text-gray-500" onClick={closeModal}>
                                <XMarkIcon className="w-6 h-6" />
                            </button>

                            <h2 className="text-2xl font-bold mb-4">WhitePaper</h2>
                            <p className="mb-6">
                                This document contains all the details about the protocol, its functionality, and how to implement it.
                                Download the full whitepaper for more detailed information.
                            </p>
                            <a
                                href="/documents/whitepaper.pdf"
                                download
                                className="bg-orange-600 text-white px-4 py-2 rounded-full hover:bg-orange-500 transition-colors"
                            >
                                Download WhitePaper
                            </a>
                        </div>
                    </Zoom>
                </div>
            )}
        </div>
    );
}
